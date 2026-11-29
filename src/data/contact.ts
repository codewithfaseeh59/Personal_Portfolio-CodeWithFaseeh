export const contact = {
  /** Public contact address. The tests fail until a real one is set. */
  email: 'codewithfaseeh@gmail.com',
  location: 'Pakistan',
  /** ISO 3166-1 code for the location. */
  countryCode: 'PK',
  availability: 'Open to remote work',
  profiles: [
    { label: 'GitHub', url: 'https://github.com/codewithfaseeh59' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/amir-faseeh-ur-rahman-khan-9008ab371/',
    },
  ],
} as const;
