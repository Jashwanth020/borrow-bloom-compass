# Loan Compass

Build a full-stack web application for a Loan Provider Consultancy platform that connects 

customers with banks/lenders offering different types of loans.

TECH STACK:

- Frontend: React with Tailwind CSS (clean, professional, trust-inspiring design — 

  blues/whites, finance-industry look)

- Backend: FastAPI (Python) or Node.js/Express

- Database: MongoDB (or PostgreSQL)

- File storage: local/server storage for uploaded documents (or S3-compatible storage)

===========================================

PAGE 1: LANDING PAGE

===========================================

- Header with logo, nav (Home, About, Contact, Login/Signup)

- Hero section with tagline like "Find the Right Loan for Your Needs"

- A grid/card section showing 5 loan categories, each clickable:

  1. Car Loan

  2. Home Loan

  3. Personal Loan

  4. Education Loan

  5. Business Loan

- Each card should have an icon, short description, and "Explore Banks" button

- Footer with company contact details, address, social links

===========================================

PAGE 2: LOAN CATEGORY PAGE (dynamic based on loan clicked)

===========================================

When a user clicks a loan type (e.g., "Home Loan"), show:

- A list of banks/NBFCs offering that loan (e.g., SBI, HDFC, ICICI, Axis, Bajaj Finserv)

- For each bank, display in a card/table:

  - Bank name & logo

  - Interest rate range (e.g., 8.5% - 10.2%)

  - Loan amount range (min - max)

  - Tenure options

  - Processing fee

  - Eligibility criteria (age, income, credit score)

  - "Apply Now" button

- Allow filtering/sorting by interest rate or loan amount

===========================================

PAGE 3: APPLICATION FORM + DOCUMENT UPLOAD

===========================================

When user clicks "Apply Now" for a specific bank + loan combination:

- Personal details form:

  - Full Name, Email, Phone Number, Date of Birth, Address

  - Loan amount required, Purpose of loan

  - Employment type, Monthly income

- Document upload section (multi-file upload, PDF/JPG/PNG accepted, max size per file):

  - Aadhaar Card

  - PAN Card

  - Passport size photo

  - Salary slips (last 3 months) / ITR (for self-employed)

  - Bank statements (last 6 months)

  - Address proof

  - Additional loan-specific documents (e.g., property papers for home loan, 

    vehicle quotation for car loan, admission letter for education loan)

- Form validation (required fields, file type/size checks)

- Submit button

===========================================

BACKEND LOGIC

===========================================

- On form submission:

  1. Save all applicant details + uploaded documents to the database, linked by 

     a unique application ID

  2. Store uploaded files securely on the server with reference paths in DB

  3. Send an email notification to the loan provider consultancy owner/admin 

     (use SMTP/SendGrid) containing:

     - Applicant details

     - Selected bank & loan type

     - Links/attachments to uploaded documents

  4. Send a confirmation email/SMS to the customer acknowledging receipt

  5. Show a "Thank you, your application has been submitted" confirmation page 

     with an application reference number

===========================================

ADMIN DASHBOARD (for the owner)

===========================================

- Login-protected admin panel

- View all submitted applications in a table (filter by loan type, bank, date, status)

- Click into an application to view full details + download documents

- Update application status (Pending / Under Review / Approved / Rejected)

- Export applications as CSV

===========================================

ADDITIONAL FEATURES

===========================================

- EMI calculator widget on loan category pages

- Basic customer authentication (signup/login) so users can track their application status

- Responsive design (mobile-friendly)

- Contact Us page with inquiry form

- Data validation and secure handling of sensitive documents (Aadhaar/PAN should 

  be stored encrypted or access-restricted)

Please scaffold this as a complete working application with sample seed data for 

at least 3 banks per loan category also include the the bank/interest-rate data with real current figures, or build the EMI calculator logic separately.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/952fd59d-145e-468f-b9f4-790a0de05f83).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
