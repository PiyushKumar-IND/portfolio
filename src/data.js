// TODO: apne real links yahan daal dena (GitHub, LinkedIn, Instagram, project repos)
export const PROFILE = {
  name: "Piyush Kumar",
  role: "Aspiring Data Scientist",
  email: "piyushkv2@gmail.com",
  phone: "+91 8603025374",
  address: "Mahipal-Pur 110037 New Delhi, India",
  github: "https://github.com/settings/profile",
  linkedin: "https://www.linkedin.com/in/piyush-kumar-77622943b/",
  instagram: "https://www.instagram.com/",
  whatsapp: "https://wa.me/918603025374",
  resume: "/Piyush_Kumar_Resume.pdf",
};

export const SKILLS = [
  {
    title: "Programming",
    items: [
      "Python",
      "SQL (MySQL)",
      "Pandas",
      "NumPy",
      " Machine Learning",
      "AI",
    ],
  },
  {
    title: "Data Science",
    items: [
      "Data Cleaning",
      "EDA",
      "Mean / Median / Std Dev",
      "Percentiles",
      "Correlation",
    ],
  },
  {
    title: "Visualization",
    items: ["Matplotlib", "Seaborn", "Power BI", "Excel", "Plotly"],
  },
  {
    title: "Tools",
    items: ["Jupyter Notebook", "MySQL Workbench", "Git", "GitHub", "VS Code"],
  },
];

export const PROJECTS = [
  {
    title: "E-commerce Sales Analytics",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn", "MySQL"],
    link: PROFILE.github,
    points: [
      "Analysed 500 orders from 746 customers (about 2.1 lakh revenue) to find sales and customer-satisfaction drivers.",
      "Reproduced the analysis in Python and MySQL using GROUP BY, HAVING, CASE WHEN and aggregates; results matched.",
      "Electronics gave about 36% of revenue; orders with 20%+ discounts earned about 22% less per order than those under 10%, with no rating gain.",
      "Built visualizations for category, region, monthly trends, payment methods and discount impact.",
    ],
  },
  {
    title: "Student Performance Analytics using NumPy",
    stack: ["Python", "NumPy"],
    link: PROFILE.github,
    points: [
      "Built a 12-lesson NumPy project on a 500-student dataset: study hours, attendance, sleep and subject marks.",
      "Calculated descriptive statistics and correlations; grouped students into four performance bands with np.where and ranked the top and bottom 10.",
    ],
  },
  {
    title: "Student Performance Analytics using Pandas",
    stack: ["Python", "Pandas", "Matplotlib"],
    link: PROFILE.github,
    points: [
      "Loaded, explored and cleaned student data: marks, attendance, city and gender.",
      "Compared performance across subjects and groups; exported results to CSV/JSON and saved Matplotlib charts.",
    ],
  },
];

export const EDUCATION = [
  { title: "Data Science Course", place: "Samyak", year: "2026" },
  {
    title: "Secondary (10th)",
    place: "Bihar School Examination Board",
    year: "2020",
  },
  { title: "Senior Secondary (12th, Science)", place: "NIOS", year: "2025" },
  {
    title: "Bachelor of Computer Applications (BCA)",
    place: "IGNOU, pursuing (2 semesters completed)",
    year: "Expected 2029",
  },
];
