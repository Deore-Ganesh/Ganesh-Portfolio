# Certificates Directory

Place your verified certificate PDFs or images (PNG/JPG/WebP) here, then add each verified entry inside `CERTIFICATIONS` in `js/config.js` with `verified: true`.

Example entry:
```js
{
  title: "Exact Certification Title",
  issuer: "Issuing Organization",
  date: "Month Year",
  credentialId: "Actual Credential ID or empty string",
  verifyUrl: "https://...",
  filePath: "assets/certificates/my-certificate.pdf",
  fileType: "pdf", // or "image"
  verified: true
}
```
