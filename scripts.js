document.addEventListener('DOMContentLoaded', () => {
  // Get the course from the URL parameters
  const params = new URLSearchParams(window.location.search);
  const course = params.get('course');

  // Set course content based on the course parameter
  if (course === 'web-development') {
    document.getElementById('course-title').textContent = 'Web Development';
    document.getElementById('course-video').src = 'https://www.youtube.com/embed/nu_pCVPKzTk'; // Correct embed URL
    document.getElementById('course-modules').innerHTML = `
      <li>Introduction to Web Development</li>
      <li>HTML & CSS Basics</li>
      <li>JavaScript Fundamentals</li>
      <li>Responsive Web Design</li>
      <li>Advanced Web Development Techniques</li>
    `;
  } else if (course === 'graphic-design') {
    document.getElementById('course-title').textContent = 'Graphic Design';
    document.getElementById('course-video').src = 'https://www.youtube.com/embed/GQS7wPujL2k'; // Correct embed URL
    document.getElementById('course-modules').innerHTML = `
      <li>Introduction to Graphic Design</li>
      <li>Adobe Photoshop Basics</li>
      <li>Color Theory and Composition</li>
      <li>Typography in Design</li>
      <li>Advanced Graphic Design Techniques</li>
    `;
  } else if (course === 'data-science') {
    document.getElementById('course-title').textContent = 'Data Science';
    document.getElementById('course-video').src = 'https://www.youtube.com/embed/-ETQ97mXXF0'; // Correct embed URL
    document.getElementById('course-modules').innerHTML = `
      <li>Introduction to Data Science</li>
      <li>Data Wrangling and Cleaning</li>
      <li>Exploratory Data Analysis</li>
      <li>Machine Learning Algorithms</li>
      <li>Data Visualization Techniques</li>
    `;
  }
});
