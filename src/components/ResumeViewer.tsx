import { resume } from '../data/about'
import { useWindowManager } from '../context/WindowManager'
import PdfIcon from './PdfIcon'

/** Opens Resume.pdf as a tab in the About Me window (from anywhere on the site). */
export function useOpenResume() {
  const { openTab } = useWindowManager()
  return () => openTab('about', { id: resume.tabId, title: 'Resume.pdf' })
}

/**
 * The resume as a tab inside the About Me window: a small toolbar with a
 * Download button, and the PDF shown in the browser's built-in PDF viewer.
 */
export default function ResumeViewer() {
  return (
    <div className="resume-viewer">
      <div className="resume-toolbar">
        <PdfIcon />
        <span className="resume-toolbar-name">{resume.fileName}</span>
        <a href={resume.href} download={resume.fileName} className="web-button web-button-plain">
          Download
        </a>
      </div>
      <iframe className="resume-frame" src={`${resume.href}#view=FitH`} title="Angela You’s resume" />
    </div>
  )
}
