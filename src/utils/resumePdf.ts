import { jsPDF } from 'jspdf'
import type { Locale } from '@/i18n'
import { getResumeContent } from '@/data/resume'
import profilePhoto from '@/assets/profile.png'

const COLORS = {
  ink: [24, 24, 27] as const,
  muted: [82, 82, 91] as const,
  soft: [113, 113, 122] as const,
  line: [228, 228, 231] as const,
  sidebar: [24, 24, 27] as const,
  sidebarText: [244, 244, 245] as const,
  sidebarMuted: [161, 161, 170] as const,
  accent: [34, 197, 94] as const,
  chipBg: [39, 39, 42] as const,
  paper: [255, 255, 255] as const,
}

async function loadImageDataUrl(src: string): Promise<string> {
  const response = await fetch(src)
  const blob = await response.blob()
  return await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

async function squarePhotoDataUrl(
  src: string,
  size = 256,
): Promise<string | null> {
  try {
    const dataUrl = await loadImageDataUrl(src)
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = dataUrl
    })

    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (!ctx) return dataUrl

    // Cover crop, top-aligned (face stays in frame).
    const scale = Math.max(size / image.width, size / image.height)
    const w = image.width * scale
    const h = image.height * scale
    const x = (size - w) / 2
    const y = 0
    ctx.drawImage(image, x, y, w, h)

    return canvas.toDataURL('image/png')
  } catch {
    return null
  }
}

function wrapText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const lines = doc.splitTextToSize(text, maxWidth) as string[]
  for (const line of lines) {
    doc.text(line, x, y)
    y += lineHeight
  }
  return y
}

/** Clickable text in accent color with an underline, so it reads as a link in print. */
function drawUnderlinedLink(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  url: string,
) {
  const width = doc.getTextWidth(text)
  doc.setTextColor(...COLORS.accent)
  doc.textWithLink(text, x, y, { url })
  doc.setDrawColor(...COLORS.accent)
  doc.setLineWidth(0.4)
  doc.line(x, y + 1.6, x + width, y + 1.6)
  return width
}

function drawAccentRule(doc: jsPDF, x: number, y: number, width: number) {
  doc.setDrawColor(...COLORS.accent)
  doc.setLineWidth(1.5)
  doc.line(x, y, x + width, y)
}

export async function downloadResumePdf(locale: Locale) {
  const resume = getResumeContent(locale)
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  const sidebarWidth = 198
  const margin = 36
  const contentX = sidebarWidth + 28
  const contentWidth = pageWidth - contentX - margin
  const contentBottom = pageHeight - 36

  const photo = await squarePhotoDataUrl(profilePhoto, 320)

  const paintSidebar = () => {
    doc.setFillColor(...COLORS.sidebar)
    doc.rect(0, 0, sidebarWidth, pageHeight, 'F')

    doc.setFillColor(...COLORS.accent)
    doc.rect(0, 0, 4, pageHeight, 'F')
  }

  const sectionTitle = (
    title: string,
    x: number,
    y: number,
    width: number,
    onDark = false,
  ) => {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...(onDark ? COLORS.accent : COLORS.accent))
    doc.text(title.toUpperCase(), x, y)
    drawAccentRule(doc, x, y + 5, Math.min(28, width))
    return y + 18
  }

  const ensureSpace = (needed: number, y: number) => {
    if (y + needed <= contentBottom) return y
    doc.addPage()
    paintSidebar()
    return margin + 8
  }

  paintSidebar()

  // Sidebar photo (square)
  let sideY = 36
  if (photo) {
    const size = 126
    const photoX = (sidebarWidth - size) / 2
    doc.addImage(photo, 'PNG', photoX, sideY, size, size)
    doc.setDrawColor(...COLORS.accent)
    doc.setLineWidth(1.5)
    doc.rect(photoX, sideY, size, size, 'S')
    sideY += size + 20
  }

  // Sidebar identity
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.setTextColor(...COLORS.sidebarText)
  sideY = wrapText(
    doc,
    resume.name,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    16,
  )
  sideY += 6
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(...COLORS.sidebarMuted)
  sideY = wrapText(
    doc,
    resume.subtitle,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    11,
  )
  sideY += 18

  // Contact
  sideY = sectionTitle(
    resume.sections.contact,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    true,
  )
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(...COLORS.sidebarText)
  sideY = wrapText(doc, resume.phone, margin - 8, sideY, sidebarWidth - 36, 11)
  sideY += 3
  sideY = wrapText(doc, resume.email, margin - 8, sideY, sidebarWidth - 36, 11)
  sideY += 3
  sideY = wrapText(
    doc,
    resume.location,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    11,
  )
  sideY += 3
  doc.setTextColor(...COLORS.sidebarMuted)
  sideY = wrapText(
    doc,
    `${resume.labels.nationality}: ${resume.nationality}`,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    11,
  )
  sideY += 16

  // Links
  sideY = sectionTitle(
    resume.sections.links,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    true,
  )
  for (const link of resume.links) {
    const href = 'pdfHref' in link && link.pdfHref ? link.pdfHref : link.href
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8.5)
    doc.setTextColor(...COLORS.sidebarText)
    doc.text(link.label, margin - 8, sideY)
    sideY += 11
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7.5)
    doc.setTextColor(...COLORS.sidebarMuted)
    sideY = wrapText(
      doc,
      href.replace(/^https?:\/\//, ''),
      margin - 8,
      sideY,
      sidebarWidth - 36,
      10,
    )
    sideY += 8
  }
  sideY += 6

  // Languages
  sideY = sectionTitle(
    resume.sections.languages,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    true,
  )
  for (const lang of resume.languages) {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8.5)
    doc.setTextColor(...COLORS.sidebarText)
    doc.text(lang.name, margin - 8, sideY)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...COLORS.sidebarMuted)
    doc.text(lang.level, sidebarWidth - 20, sideY, { align: 'right' })
    sideY += 13
  }
  sideY += 10

  // Skills
  sideY = sectionTitle(
    resume.sections.skills,
    margin - 8,
    sideY,
    sidebarWidth - 36,
    true,
  )
  const chipPadX = 6
  const chipGap = 5
  let chipX = margin - 8
  let chipY = sideY
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7.5)

  for (const skill of resume.skills) {
    const textW = doc.getTextWidth(skill)
    const chipW = textW + chipPadX * 2
    const chipH = 14
    if (chipX + chipW > sidebarWidth - 18) {
      chipX = margin - 8
      chipY += chipH + chipGap
    }
    doc.setFillColor(...COLORS.chipBg)
    doc.roundedRect(chipX, chipY - 9, chipW, chipH, 3, 3, 'F')
    doc.setTextColor(...COLORS.sidebarText)
    doc.text(skill, chipX + chipPadX, chipY)
    chipX += chipW + chipGap
  }

  // Main header
  let y = margin + 10
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(24)
  doc.setTextColor(...COLORS.ink)
  doc.text(resume.name, contentX, y)
  y += 18
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(...COLORS.muted)
  y = wrapText(doc, resume.subtitle, contentX, y, contentWidth, 13)
  y += 10
  doc.setDrawColor(...COLORS.line)
  doc.setLineWidth(0.8)
  doc.line(contentX, y, contentX + contentWidth, y)
  y += 22

  // Experience
  y = sectionTitle(resume.sections.experience, contentX, y, contentWidth)
  for (const item of resume.experience) {
    y = ensureSpace(52, y)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(...COLORS.ink)
    y = wrapText(doc, item.role, contentX, y, contentWidth - 110, 13)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    doc.setTextColor(...COLORS.soft)
    doc.text(item.period, contentX + contentWidth, y - 13, { align: 'right' })

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...COLORS.accent)
    doc.text(item.company, contentX, y)
    y += 13

    const jobText =
      'brief' in item && item.brief ? item.brief : item.description
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(...COLORS.muted)
    y = wrapText(doc, jobText, contentX, y, contentWidth, 11)

    if (item.work.length > 0) {
      if (item.sampleHint) {
        y += 2
        doc.setFont('helvetica', 'italic')
        doc.setFontSize(8)
        doc.setTextColor(...COLORS.soft)
        y = wrapText(doc, item.sampleHint, contentX, y, contentWidth, 10)
      }

      y += 3
      y = ensureSpace(24, y)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(7.5)
      doc.setTextColor(...COLORS.soft)
      doc.text(resume.samplesLabel.toUpperCase(), contentX, y)
      y += 11

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8.5)
      const separator = '  |  '
      const separatorW = doc.getTextWidth(separator)
      let linkX = contentX
      for (const [index, work] of item.work.entries()) {
        const labelW = doc.getTextWidth(work.label)
        if (linkX > contentX && linkX + labelW > contentX + contentWidth) {
          y += 12
          y = ensureSpace(12, y)
          linkX = contentX
        }
        drawUnderlinedLink(doc, work.label, linkX, y, work.href)
        linkX += labelW
        if (index < item.work.length - 1) {
          doc.setTextColor(...COLORS.soft)
          doc.text(separator, linkX, y)
          linkX += separatorW
        }
      }
      y += 12
    }

    if (item.technologies.length > 0) {
      y += 1
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8)
      doc.setTextColor(...COLORS.soft)
      y = wrapText(
        doc,
        item.technologies.join('  ·  '),
        contentX,
        y,
        contentWidth,
        10,
      )
    }

    y += 8
    doc.setDrawColor(...COLORS.line)
    doc.setLineWidth(0.6)
    doc.line(contentX, y, contentX + contentWidth, y)
    y += 12
  }

  // Personal projects
  y = ensureSpace(48, y)
  y = sectionTitle(resume.sections.projects, contentX, y, contentWidth)
  for (const project of resume.personalProjects) {
    y = ensureSpace(36, y)

    const projectHref = 'demo' in project && project.demo ? project.demo : ''
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    let nameW: number
    if (projectHref) {
      nameW = drawUnderlinedLink(doc, project.name, contentX, y, projectHref)
    } else {
      doc.setTextColor(...COLORS.ink)
      doc.text(project.name, contentX, y)
      nameW = doc.getTextWidth(project.name)
    }
    if (project.status) {
      doc.setFont('helvetica', 'italic')
      doc.setFontSize(8)
      doc.setTextColor(...COLORS.soft)
      doc.text(project.status, contentX + nameW + 8, y)
    }
    if (projectHref) {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8)
      doc.setTextColor(...COLORS.soft)
      doc.text(`${resume.sections.demo}: ${projectHref.replace(/^https?:\/\//, '')}`, contentX, y + 10)
      y += 10
    }
    y += 12

    const projectText =
      'brief' in project && project.brief ? project.brief : project.description
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(...COLORS.muted)
    y = wrapText(doc, projectText, contentX, y, contentWidth, 11)

    y += 1
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(...COLORS.soft)
    y = wrapText(
      doc,
      project.technologies.join('  ·  '),
      contentX,
      y,
      contentWidth,
      10,
    )
    y += 8
  }

  // Education
  y = ensureSpace(70, y)
  y = sectionTitle(resume.sections.education, contentX, y, contentWidth)
  for (const item of resume.education) {
    y = ensureSpace(48, y)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(...COLORS.ink)
    y = wrapText(doc, item.degree, contentX, y, contentWidth, 13)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...COLORS.accent)
    doc.text(item.school, contentX, y)
    y += 12
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...COLORS.soft)
    doc.text(item.period, contentX, y)
    y += 16
  }

  // Courses
  y = ensureSpace(60, y)
  y = sectionTitle(resume.sections.courses, contentX, y, contentWidth)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...COLORS.muted)
  for (const course of resume.courses) {
    y = ensureSpace(20, y)
    doc.setFillColor(...COLORS.accent)
    doc.circle(contentX + 2, y - 2.5, 1.4, 'F')
    y = wrapText(doc, course, contentX + 10, y, contentWidth - 10, 12)
    y += 5
  }

  if (resume.ongoingCourses.length > 0) {
    y += 8
    y = ensureSpace(40, y)
    y = sectionTitle(resume.sections.ongoing, contentX, y, contentWidth)
    for (const course of resume.ongoingCourses) {
      y = ensureSpace(20, y)
      doc.setFillColor(...COLORS.accent)
      doc.circle(contentX + 2, y - 2.5, 1.4, 'F')
      y = wrapText(doc, course, contentX + 10, y, contentWidth - 10, 12)
      y += 5
    }
  }

  const filename =
    locale === 'es' ? 'Brian-De-Winne-CV.pdf' : 'Brian-De-Winne-Resume.pdf'
  doc.save(filename)
}
