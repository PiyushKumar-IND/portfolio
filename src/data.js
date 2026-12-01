// TODO: apne real links yahan daal dena (GitHub, LinkedIn, Instagram, project repos)
export const PROFILE = {
  name: "Piyush Kumar",
  role: "Aspiring Data Scientist",
  email: "piyushkv2@gmail.com",
  phone: "+91 8603025374",
  address: "Mahipal-Pur, New Delhi-110037, India",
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
      "Analysed 5,000 e-commerce order records to identify sales trends, revenue performance, and customer purchasing patterns.",
      "Used Python, Pandas, and NumPy for data cleaning, manipulation, and exploratory data analysis.",
      "Performed SQL analysis using GROUP BY, HAVING, CASE WHEN, and aggregate functions to extract business insights.",
      "Identified key performance indicators, including total revenue (5.11 million), average revenue per order (1,021.96), and sales performance across product categories and regions.",
      "Created interactive visualizations to analyse revenue by category, regional performance, monthly sales trends, payment methods, and customer ratings.",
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
      "Loaded, explored, and cleaned student performance data, including marks, attendance, city, and gender using Python and Pandas.",
      "Analysed missing values, calculated descriptive statistics, and identified patterns in student academic performance.",
      "Compared subject-wise performance and evaluated results across different student groups.",
      "Used Pandas operations such as filtering, grouping, sorting, and aggregation to extract meaningful insights.",
      "Exported processed datasets to CSV and JSON formats for further analysis and reporting.",
      "Created Matplotlib visualizations to present student performance trends and support data-driven insights.",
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
