// Job Application | SkyView Technology
// Converted from html/job-application.html. Shared sections (consultation form, client
// testimonials) use the same React components as the home page; interactive
// widgets are wired up in src/hooks/usePageBehaviors.js.
import { Link } from 'react-router-dom';

export default function JobApplicationPage() {
  return (
    <>
      <svg className="icon-definitions" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow" viewBox="0 0 24 24">
            {' '}
            <path d="M4 12h15m-6-6 6 6-6 6" />{' '}
          </symbol>
          <symbol id="chevron" viewBox="0 0 24 24">
            {' '}
            <path d="m9 5 7 7-7 7" />{' '}
          </symbol>
          <symbol id="phone" viewBox="0 0 24 24">
            {' '}
            <path d="m7 3 3 5-3 3a15 15 0 0 0 6 6l3-3 5 3v3c0 1-1 2-2 2C10 22 2 14 2 5c0-1 1-2 2-2z" />{' '}
          </symbol>
          <symbol id="pin" viewBox="0 0 24 24">
            {' '}
            <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /> <circle cx="12" cy="10" r="2.5" />{' '}
          </symbol>
          <symbol id="check" viewBox="0 0 24 24">
            {' '}
            <path d="m5 12 4 4L19 6" />{' '}
          </symbol>
          <symbol id="shield" viewBox="0 0 24 24">
            {' '}
            <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" /> <path d="m8 11 3 3 5-5" />{' '}
          </symbol>
        </defs>
      </svg>{' '}
      <section className="pt-hero" aria-labelledby="job-application-heading">
        {' '}
        <div className="container pt-hero-container">
          {' '}
          <div className="pt-hero-content">
            {' '}
            <h1 className="pt-hero-title" id="job-application-heading">
              Job <span>Application</span>
            </h1>{' '}
            <p className="pt-hero-description">Please fill out the form below.</p>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
      <section className="ja-section" aria-label="Job application form">
        {' '}
        <div className="container ja-layout">
          {' '}
          <nav className="ja-steps" aria-label="Application sections">
            {' '}
            <p className="ja-required-note">
              <span className="ja-req" aria-hidden="true">
                *
              </span>{' '}
              indicates required fields
            </p>{' '}
            <ol>
              <li>
                <a href="#personal">Personal Information</a>
              </li>
              <li>
                <a href="#position-information">Position Information</a>
              </li>
              <li>
                <a href="#eligibility">Eligibility &amp; Background</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#employment">Previous Employment</a>
              </li>
              <li>
                <a href="#references">References</a>
              </li>
              <li>
                <a href="#military">Military Service</a>
              </li>
              <li>
                <a href="#signature">Disclaimer &amp; Signature</a>
              </li>
            </ol>{' '}
          </nav>{' '}
          <form className="ja-form" id="job-application-form" aria-describedby="job-application-required">
            {' '}
            <p className="ja-sr-only" id="job-application-required">
              Fields marked with an asterisk are required.
            </p>{' '}
            <section className="ja-card" id="personal" aria-labelledby="personal-title">
              <h2 className="ja-card-title" id="personal-title">
                Personal Information
              </h2>
              <div className="ja-grid">
                <div className="ja-field">
                  <label htmlFor="first-name">
                    First Name{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input id="first-name" name="first-name" type="text" autoComplete="given-name" required />
                </div>
                <div className="ja-field">
                  <label htmlFor="last-name">
                    Last Name{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input id="last-name" name="last-name" type="text" autoComplete="family-name" required />
                </div>
                <fieldset className="ja-field ja-span ja-address">
                  <legend>
                    Address{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </legend>
                  <div className="ja-grid">
                    <div className="ja-field ja-span">
                      <label htmlFor="address-street">
                        Street Address{' '}
                        <span className="ja-req" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="address-street"
                        name="address-street"
                        type="text"
                        autoComplete="address-line1"
                        required
                      />
                    </div>
                    <div className="ja-field ja-span">
                      <label htmlFor="address-line2">Address Line 2</label>
                      <input id="address-line2" name="address-line2" type="text" autoComplete="address-line2" />
                    </div>
                  </div>
                  <div className="ja-grid ja-grid-3">
                    <div className="ja-field">
                      <label htmlFor="address-city">
                        City{' '}
                        <span className="ja-req" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input id="address-city" name="address-city" type="text" autoComplete="address-level2" required />
                    </div>
                    <div className="ja-field">
                      <label htmlFor="address-state">
                        State / Province / Region{' '}
                        <span className="ja-req" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="address-state"
                        name="address-state"
                        type="text"
                        autoComplete="address-level1"
                        required
                      />
                    </div>
                    <div className="ja-field">
                      <label htmlFor="address-zip">
                        ZIP / Postal Code{' '}
                        <span className="ja-req" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input id="address-zip" name="address-zip" type="text" autoComplete="postal-code" required />
                    </div>
                  </div>
                </fieldset>
                <div className="ja-field">
                  <label htmlFor="email">
                    Email{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="ja-field">
                  <label htmlFor="applicant-phone">
                    Phone{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input id="applicant-phone" name="applicant-phone" type="tel" autoComplete="tel" required />
                </div>
              </div>
            </section>{' '}
            <section className="ja-card" id="position-information" aria-labelledby="position-information-title">
              <h2 className="ja-card-title" id="position-information-title">
                Position Information
              </h2>
              <div className="ja-grid">
                <div className="ja-field">
                  <label htmlFor="position">
                    What position are you applying for?{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select id="position" name="position" required>
                    <option value="">Select a position</option>
                    <option>Network Engineer</option>
                    <option>Office Assistant</option>
                  </select>
                </div>
                <div className="ja-field">
                  <label htmlFor="start-date">Available start date</label>
                  <input id="start-date" name="start-date" type="date" />
                </div>
              </div>
            </section>{' '}
            <section className="ja-card" id="eligibility" aria-labelledby="eligibility-title">
              <h2 className="ja-card-title" id="eligibility-title">
                Eligibility &amp; Background
              </h2>
              <div className="ja-grid">
                <fieldset className="ja-field ja-span ja-choice-group">
                  <legend>
                    Are you a citizen of the United States?{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </legend>
                  <div className="ja-choices">
                    <label className="ja-choice">
                      <input type="radio" name="us-citizen" defaultValue="Yes" required /> Yes
                    </label>
                    <label className="ja-choice">
                      <input type="radio" name="us-citizen" defaultValue="No" /> No
                    </label>
                  </div>
                </fieldset>
                <fieldset className="ja-field ja-span ja-choice-group">
                  <legend>
                    Have you ever been convicted of a felony?{' '}
                    <span className="ja-req" aria-hidden="true">
                      *
                    </span>
                  </legend>
                  <div className="ja-choices">
                    <label className="ja-choice">
                      <input type="radio" name="felony" defaultValue="Yes" required /> Yes
                    </label>
                    <label className="ja-choice">
                      <input type="radio" name="felony" defaultValue="No" /> No
                    </label>
                  </div>
                </fieldset>
                <div className="ja-field ja-span">
                  <label htmlFor="felony-explanation">If yes, please explain</label>
                  <p className="ja-help" id="felony-explanation-help">
                    Include date, type of offense, city, state.
                  </p>
                  <input
                    id="felony-explanation"
                    name="felony-explanation"
                    type="text"
                    aria-describedby="felony-explanation-help"
                  />
                </div>
                <fieldset className="ja-field ja-span ja-choice-group">
                  <legend>May we run a criminal background check?</legend>
                  <div className="ja-choices">
                    <label className="ja-choice">
                      <input type="radio" name="background-check" defaultValue="Yes" /> Yes
                    </label>
                    <label className="ja-choice">
                      <input type="radio" name="background-check" defaultValue="No" /> No
                    </label>
                  </div>
                </fieldset>
              </div>
            </section>{' '}
            <section className="ja-card" id="education" aria-labelledby="education-title">
              <h2 className="ja-card-title" id="education-title">
                Education
              </h2>
              <div className="ja-grid">
                <div className="ja-field ja-span">
                  <label htmlFor="education-level">What is your highest level of education? Degree?</label>
                  <input id="education-level" name="education-level" type="text" />
                </div>
                <div className="ja-field ja-span">
                  <label htmlFor="education-information">Education Information</label>
                  <p className="ja-help" id="education-information-help">
                    School/College name, Address, Degree, Years, Did you Graduate?
                  </p>
                  <textarea
                    id="education-information"
                    name="education-information"
                    rows="4"
                    aria-describedby="education-information-help"
                  />
                </div>
              </div>
            </section>{' '}
            <section className="ja-card" id="employment" aria-labelledby="employment-title">
              <h2 className="ja-card-title" id="employment-title">
                Previous Employment
              </h2>
              <div className="ja-grid">
                <fieldset className="ja-field ja-span ja-choice-group">
                  <legend>What is your current employment status?</legend>
                  <div className="ja-choices">
                    <label className="ja-choice">
                      <input type="radio" name="employment-status" defaultValue="Employed" /> Employed
                    </label>
                    <label className="ja-choice">
                      <input type="radio" name="employment-status" defaultValue="Unemployed" /> Unemployed
                    </label>
                    <label className="ja-choice">
                      <input type="radio" name="employment-status" defaultValue="Self-Employed" /> Self-Employed
                    </label>
                    <label className="ja-choice">
                      <input type="radio" name="employment-status" defaultValue="Student" /> Student
                    </label>
                  </div>
                </fieldset>
              </div>
              <div className="ja-employer" aria-labelledby="employment-1-title" role="group">
                <h3 className="ja-subtitle" id="employment-1-title">
                  1. Most Recent Employment
                </h3>
                <div className="ja-grid">
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-1-info">Most Recent Employment Information</label>
                    <input id="employment-1-info" name="employment-1-info" type="text" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-1-hire-date">Date of Hire</label>
                    <input id="employment-1-hire-date" name="employment-1-hire-date" type="date" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-1-phone">Phone Number</label>
                    <input id="employment-1-phone" name="employment-1-phone" type="tel" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-1-starting-salary">
                      Starting Salary{' '}
                      <span className="ja-req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="employment-1-starting-salary"
                      name="employment-1-starting-salary"
                      type="number"
                      required
                      step="any"
                      inputMode="decimal"
                    />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-1-ending-salary">
                      Ending Salary{' '}
                      <span className="ja-req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="employment-1-ending-salary"
                      name="employment-1-ending-salary"
                      type="number"
                      required
                      step="any"
                      inputMode="decimal"
                    />
                  </div>
                  <fieldset className="ja-field ja-span ja-address">
                    <legend>Address</legend>
                    <div className="ja-grid">
                      <div className="ja-field ja-span">
                        <label htmlFor="employment-1-address-street">Street Address</label>
                        <input id="employment-1-address-street" name="employment-1-address-street" type="text" />
                      </div>
                      <div className="ja-field ja-span">
                        <label htmlFor="employment-1-address-line2">Address Line 2</label>
                        <input id="employment-1-address-line2" name="employment-1-address-line2" type="text" />
                      </div>
                    </div>
                    <div className="ja-grid ja-grid-3">
                      <div className="ja-field">
                        <label htmlFor="employment-1-address-city">City</label>
                        <input id="employment-1-address-city" name="employment-1-address-city" type="text" />
                      </div>
                      <div className="ja-field">
                        <label htmlFor="employment-1-address-state">State / Province / Region</label>
                        <input id="employment-1-address-state" name="employment-1-address-state" type="text" />
                      </div>
                      <div className="ja-field">
                        <label htmlFor="employment-1-address-zip">ZIP / Postal Code</label>
                        <input id="employment-1-address-zip" name="employment-1-address-zip" type="text" />
                      </div>
                    </div>
                  </fieldset>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-1-job-title">Job Title</label>
                    <input id="employment-1-job-title" name="employment-1-job-title" type="text" />
                  </div>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-1-responsibilities">Responsibilities</label>
                    <textarea id="employment-1-responsibilities" name="employment-1-responsibilities" rows="4" />
                  </div>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-1-reason-for-leaving">Reason for Leaving</label>
                    <textarea id="employment-1-reason-for-leaving" name="employment-1-reason-for-leaving" rows="4" />
                  </div>
                  <fieldset className="ja-field ja-span ja-choice-group">
                    <legend>May we contact your supervisor as a reference?</legend>
                    <div className="ja-choices">
                      <label className="ja-choice">
                        <input type="radio" name="employment-1-contact-supervisor" defaultValue="Yes" /> Yes
                      </label>
                      <label className="ja-choice">
                        <input type="radio" name="employment-1-contact-supervisor" defaultValue="No" /> No
                      </label>
                    </div>
                  </fieldset>
                </div>
              </div>
              <div className="ja-employer" aria-labelledby="employment-2-title" role="group">
                <h3 className="ja-subtitle" id="employment-2-title">
                  2. Employment
                </h3>
                <div className="ja-grid">
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-2-info">Employment Information</label>
                    <input id="employment-2-info" name="employment-2-info" type="text" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-2-hire-date">Date of Hire</label>
                    <input id="employment-2-hire-date" name="employment-2-hire-date" type="date" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-2-phone">Phone Number</label>
                    <input id="employment-2-phone" name="employment-2-phone" type="tel" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-2-starting-salary">
                      Starting Salary{' '}
                      <span className="ja-req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="employment-2-starting-salary"
                      name="employment-2-starting-salary"
                      type="number"
                      required
                      step="any"
                      inputMode="decimal"
                    />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-2-ending-salary">
                      Ending Salary{' '}
                      <span className="ja-req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="employment-2-ending-salary"
                      name="employment-2-ending-salary"
                      type="number"
                      required
                      step="any"
                      inputMode="decimal"
                    />
                  </div>
                  <fieldset className="ja-field ja-span ja-address">
                    <legend>Address</legend>
                    <div className="ja-grid">
                      <div className="ja-field ja-span">
                        <label htmlFor="employment-2-address-street">Street Address</label>
                        <input id="employment-2-address-street" name="employment-2-address-street" type="text" />
                      </div>
                      <div className="ja-field ja-span">
                        <label htmlFor="employment-2-address-line2">Address Line 2</label>
                        <input id="employment-2-address-line2" name="employment-2-address-line2" type="text" />
                      </div>
                    </div>
                    <div className="ja-grid ja-grid-3">
                      <div className="ja-field">
                        <label htmlFor="employment-2-address-city">City</label>
                        <input id="employment-2-address-city" name="employment-2-address-city" type="text" />
                      </div>
                      <div className="ja-field">
                        <label htmlFor="employment-2-address-state">State / Province / Region</label>
                        <input id="employment-2-address-state" name="employment-2-address-state" type="text" />
                      </div>
                      <div className="ja-field">
                        <label htmlFor="employment-2-address-zip">ZIP / Postal Code</label>
                        <input id="employment-2-address-zip" name="employment-2-address-zip" type="text" />
                      </div>
                    </div>
                  </fieldset>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-2-job-title">Job Title</label>
                    <input id="employment-2-job-title" name="employment-2-job-title" type="text" />
                  </div>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-2-responsibilities">Responsibilities</label>
                    <textarea id="employment-2-responsibilities" name="employment-2-responsibilities" rows="4" />
                  </div>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-2-reason-for-leaving">Reason for Leaving</label>
                    <textarea id="employment-2-reason-for-leaving" name="employment-2-reason-for-leaving" rows="4" />
                  </div>
                  <fieldset className="ja-field ja-span ja-choice-group">
                    <legend>May we contact your supervisor as a reference?</legend>
                    <div className="ja-choices">
                      <label className="ja-choice">
                        <input type="radio" name="employment-2-contact-supervisor" defaultValue="Yes" /> Yes
                      </label>
                      <label className="ja-choice">
                        <input type="radio" name="employment-2-contact-supervisor" defaultValue="No" /> No
                      </label>
                    </div>
                  </fieldset>
                </div>
              </div>
              <div className="ja-employer" aria-labelledby="employment-3-title" role="group">
                <h3 className="ja-subtitle" id="employment-3-title">
                  3. Employment
                </h3>
                <div className="ja-grid">
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-3-info">Employment Information</label>
                    <input id="employment-3-info" name="employment-3-info" type="text" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-3-hire-date">Date of Hire</label>
                    <input id="employment-3-hire-date" name="employment-3-hire-date" type="date" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-3-phone">Phone Number</label>
                    <input id="employment-3-phone" name="employment-3-phone" type="tel" />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-3-starting-salary">
                      Starting Salary{' '}
                      <span className="ja-req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="employment-3-starting-salary"
                      name="employment-3-starting-salary"
                      type="number"
                      required
                      step="any"
                      inputMode="decimal"
                    />
                  </div>
                  <div className="ja-field">
                    <label htmlFor="employment-3-ending-salary">
                      Ending Salary{' '}
                      <span className="ja-req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="employment-3-ending-salary"
                      name="employment-3-ending-salary"
                      type="number"
                      required
                      step="any"
                      inputMode="decimal"
                    />
                  </div>
                  <fieldset className="ja-field ja-span ja-address">
                    <legend>Address</legend>
                    <div className="ja-grid">
                      <div className="ja-field ja-span">
                        <label htmlFor="employment-3-address-street">Street Address</label>
                        <input id="employment-3-address-street" name="employment-3-address-street" type="text" />
                      </div>
                      <div className="ja-field ja-span">
                        <label htmlFor="employment-3-address-line2">Address Line 2</label>
                        <input id="employment-3-address-line2" name="employment-3-address-line2" type="text" />
                      </div>
                    </div>
                    <div className="ja-grid ja-grid-3">
                      <div className="ja-field">
                        <label htmlFor="employment-3-address-city">City</label>
                        <input id="employment-3-address-city" name="employment-3-address-city" type="text" />
                      </div>
                      <div className="ja-field">
                        <label htmlFor="employment-3-address-state">State / Province / Region</label>
                        <input id="employment-3-address-state" name="employment-3-address-state" type="text" />
                      </div>
                      <div className="ja-field">
                        <label htmlFor="employment-3-address-zip">ZIP / Postal Code</label>
                        <input id="employment-3-address-zip" name="employment-3-address-zip" type="text" />
                      </div>
                    </div>
                  </fieldset>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-3-job-title">Job Title</label>
                    <input id="employment-3-job-title" name="employment-3-job-title" type="text" />
                  </div>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-3-responsibilities">Responsibilities</label>
                    <textarea id="employment-3-responsibilities" name="employment-3-responsibilities" rows="4" />
                  </div>
                  <div className="ja-field ja-span">
                    <label htmlFor="employment-3-reason-for-leaving">Reason for Leaving</label>
                    <textarea id="employment-3-reason-for-leaving" name="employment-3-reason-for-leaving" rows="4" />
                  </div>
                  <fieldset className="ja-field ja-span ja-choice-group">
                    <legend>May we contact your supervisor as a reference?</legend>
                    <div className="ja-choices">
                      <label className="ja-choice">
                        <input type="radio" name="employment-3-contact-supervisor" defaultValue="Yes" /> Yes
                      </label>
                      <label className="ja-choice">
                        <input type="radio" name="employment-3-contact-supervisor" defaultValue="No" /> No
                      </label>
                    </div>
                  </fieldset>
                </div>
              </div>
            </section>{' '}
            <section className="ja-card" id="references" aria-labelledby="references-title">
              <h2 className="ja-card-title" id="references-title">
                References
              </h2>
              <div className="ja-grid">
                <div className="ja-field ja-span">
                  <label htmlFor="references-list">References</label>
                  <p className="ja-help" id="references-list-help">
                    Please list 3 references. Name, company, relationship, and contact info.
                  </p>
                  <textarea
                    id="references-list"
                    name="references-list"
                    rows="4"
                    aria-describedby="references-list-help"
                  />
                </div>
              </div>
            </section>{' '}
            <section className="ja-card" id="military" aria-labelledby="military-title">
              <h2 className="ja-card-title" id="military-title">
                Military Service
              </h2>
              <div className="ja-grid">
                <div className="ja-field ja-span">
                  <label htmlFor="military-service">Military Service?</label>
                  <p className="ja-help" id="military-service-help">
                    Branch, Dates, Type of Discharge, Other Information.
                  </p>
                  <textarea
                    id="military-service"
                    name="military-service"
                    rows="4"
                    aria-describedby="military-service-help"
                  />
                </div>
              </div>
            </section>{' '}
            <section className="ja-card" id="signature" aria-labelledby="signature-title">
              <h2 className="ja-card-title" id="signature-title">
                Disclaimer &amp; Signature
              </h2>
              <div className="ja-disclaimer">
                <p>
                  By signing below, I certify that my answers are true and complete to the best of my knowledge. If this
                  application leads to employment, I understand that false or misleading information in my application
                  or interview may result in my release.
                </p>
                <p>
                  By signing this Application, you authorize SkyView Technology, Inc. to run a full background check.
                </p>
              </div>
              <div className="ja-grid">
                <div className="ja-field">
                  <label htmlFor="signature-name">Signature</label>
                  <p className="ja-help" id="signature-name-help">
                    Type your full name to sign.
                  </p>
                  <input
                    id="signature-name"
                    name="signature-name"
                    type="text"
                    autoComplete="name"
                    aria-describedby="signature-name-help"
                  />
                </div>
                <div className="ja-field">
                  <label htmlFor="signature-date">Date</label>
                  <input id="signature-date" name="signature-date" type="date" />
                </div>
              </div>
              <div className="ja-actions">
                <button className="button button-blue ja-submit" type="submit">
                  Send Application{' '}
                  <svg className="icon" aria-hidden="true">
                    <use href="#arrow" />
                  </svg>
                </button>
                <p className="form-status" id="job-application-status" role="status" tabIndex="-1" hidden />
              </div>
            </section>{' '}
          </form>{' '}
        </div>{' '}
      </section>{' '}
      <section className="mountain-support-section" aria-labelledby="mountain-support-title">
        {' '}
        <div className="container">
          {' '}
          <div className="mountain-support-copy">
            {' '}
            <h2 id="mountain-support-title">
              We All Know that Success Requires
              <br />a Strong Support System
            </h2>{' '}
            <p>
              SkyView Technology works with many businesses across many different vertical markets. We have worked with
              several Medical Practices, Legal Practices and Non-Profit Businesses as well as Technology companies,
              Service Companies and companies like yours.
            </p>{' '}
            <p>Call us today to discuss how our Computer Networking expertise can help your business thrive.</p>{' '}
            <Link to="/get-a-quote" className="button button-blue">
              Get in touch today{' '}
              <svg className="icon" aria-hidden="true">
                <use href="#arrow" />
              </svg>
            </Link>{' '}
          </div>{' '}
        </div>{' '}
      </section>{' '}
    </>
  );
}
