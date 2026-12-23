import Card from '../components/common/Card.jsx'
import './AboutPage.css'

/**
 * About route. Reached from the sidebar, so it must carry real content rather
 * than an empty placeholder. It explains what ScholarTrack is, how data is
 * stored, and how sample records should be interpreted.
 */
export default function AboutPage() {
  return (
    <div className="about">
      <p className="about__lead">
        ScholarTrack is a personal workspace for tracking scholarship
        opportunities and the work required to apply for them. It keeps your
        opportunities, deadlines and notes in one place so fewer of them slip
        through the cracks.
      </p>

      <Card title="Where your data lives">
        <div className="about__prose">
          <p>
            Everything you enter is saved in your browser's{' '}
            <strong>local storage</strong>. There is no account, no server and
            no cloud sync — your records never leave this device.
          </p>
          <ul className="about__list">
            <li>
              Data stays available when you refresh or reopen the page in the
              same browser.
            </li>
            <li>
              Clearing your browser's site data, or using private/incognito
              mode, will erase it.
            </li>
            <li>
              Because storage is per browser and per device, your records will
              not appear on another computer or browser.
            </li>
          </ul>
        </div>
      </Card>

      <Card title="About sample records">
        <div className="about__prose">
          <p>
            Any example records shown in this app are there only to illustrate
            how the interface works. They are illustrations, not real,
            verified, or currently open scholarship opportunities.
          </p>
          <p>
            Always confirm eligibility, amounts and deadlines on the official
            source that the record links to.
          </p>
        </div>
      </Card>

      <Card title="Built with">
        <div className="about__prose">
          <p>
            ScholarTrack is a frontend-only application built with React and
            Vite in plain JavaScript. It runs entirely in your browser and has
            no backend or database in this version.
          </p>
        </div>
      </Card>
    </div>
  )
}
