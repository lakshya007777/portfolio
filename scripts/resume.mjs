import { PDFDocument, StandardFonts, rgb, PDFString } from 'pdf-lib'

export async function createResume({ site, projects, education, campus }) {
  const pdf = await PDFDocument.create()
  const page = pdf.addPage([595, 842])
  const regular = await pdf.embedFont(StandardFonts.Helvetica)
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  const ink = rgb(0.08, 0.09, 0.14)
  const purple = rgb(0.34, 0.19, 0.79)
  const grey = rgb(0.24, 0.26, 0.32)
  pdf.setTitle(site.displayName + ' | Résumé')
  pdf.setAuthor(site.displayName)
  pdf.setLanguage('en-IN')

  function text(value, y, size = 11, font = regular, color = grey, x = 46) {
    if (x + font.widthOfTextAtSize(value, size) > 550 || y < 32) throw Error('Résumé overflow: ' + value)
    page.drawText(value, { x, y, size, font, color })
  }
  function link(label, url, x, y) {
    text(label, y, 11, bold, purple, x)
    const annotation = pdf.context.obj({
      Type: 'Annot', Subtype: 'Link', Border: [0, 0, 0],
      Rect: [x, y - 3, x + bold.widthOfTextAtSize(label, 11), y + 12],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
    })
    page.node.addAnnot(pdf.context.register(annotation))
  }
  function heading(label, y) {
    text(label.toUpperCase(), y, 11, bold, purple)
    page.drawLine({ start: { x: 46, y: y - 9 }, end: { x: 549, y: y - 9 }, thickness: 0.7, color: rgb(.83, .82, .90) })
  }

  page.drawRectangle({ x: 46, y: 789, width: 40, height: 5, color: purple })
  text(site.displayName, 744, 32, bold, ink)
  text(site.role + '   /   ' + site.hometown, 718, 14)
  link('lakshyasingh.dev', site.url, 46, 690)
  link('GitHub / ' + site.handle, site.github, 180, 690)
  link('Contact on LinkedIn', site.linkedin, 355, 690)
  heading('Education', 641)
  text(education, 607, 13, bold, ink)
  text(campus, 586)
  heading('Technical skills', 542)
  site.skills.forEach(([group, ...skills], i) => {
    text(group, 509 - i * 22, 11, bold, ink)
    text(skills.join('  /  '), 509 - i * 22, 11, regular, grey, 149)
  })
  heading('Selected projects', 420)
  let y = 384
  for (const project of projects.slice(0, 4)) {
    text(project.title, y, 14, bold, ink)
    link('Case study', site.url + 'projects/' + project.slug + '/', 421, y)
    if (project.repo) link('Code', site.github + '/' + project.repo, 519, y)
    else if (project.demo) link('Site', project.demo, 519, y)
    text(project.stack.join('  /  '), y - 17, 10, bold, purple)
    y -= 36
    let line = ''
    for (const word of project.description.split(' ')) {
      if (regular.widthOfTextAtSize(line + ' ' + word, 11) > 501) {
        text(line, y)
        y -= 15
        line = ''
      }
      line = line ? line + ' ' + word : word
    }
    text(line, y)
    y -= 48
  }
  return pdf.save()
}
