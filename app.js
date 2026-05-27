// app.js
document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
  
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      
      const icon = menuToggle.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  
    // Skills Data
    const skills = [
      { name: "C#", icon: "fas fa-code" },
      { name: "Java", icon: "fab fa-java" },
      { name: "C", icon: "fas fa-code" },
      { name: "HTML/CSS", icon: "fab fa-html5" },
      { name: "JavaScript", icon: "fab fa-js" },
      { name: "Bootstrap", icon: "fab fa-bootstrap" },
      { name: "SQL Server", icon: "fas fa-database" },
      { name: "Java Servlet", icon: "fas fa-server" },
      { name: ".NET WPF", icon: "fas fa-laptop-code" },
      { name: "Entity Framework", icon: "fas fa-database" }
    ];
  
    const skillsGrid = document.getElementById('skills-grid');
    skills.forEach(skill => {
      const card = document.createElement('div');
      card.className = 'skill-card';
      card.innerHTML = `
        <i class="${skill.icon}"></i>
        <h3>${skill.name}</h3>
      `;
      skillsGrid.appendChild(card);
    });
  
    // Projects Data
    const projects = [
      {
        title: "Football Club Manager",
        description: "Desktop application for managing football club operations including members, attendance, tournaments, and player performance statistics.",
        tech: "C#, .NET (WPF), Entity Framework Core, SQL Server",
        date: "21/06/2025 - 05/08/2025"
      },
      {
        title: "Mochi shop management system",
        description: "Modern responsive website for a Mochi shop with menu display, shopping cart and online booking features.",
        tech: "HTML, CSS, JavaScript, Bootstrap",
         date: "15/01/2025 - 06/03/2025"
      },
      {
        title: "Student Management System",
        description: "Java-based system to manage student records, grades and academic information with database integration.",
        tech: "Java, SQL, Servlet"
      }
    ];
  
    const projectsGrid = document.getElementById('projects-grid');
    projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="project-info">
          <h3>${project.title}</h3>
          ${project.date ? `<small>${project.date}</small>` : ''}
          <p>${project.description}</p>
          <small><strong>Tech:</strong> ${project.tech}</small>
        </div>
      `;
      projectsGrid.appendChild(card);
    });
  
    // Contact Form
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      alert(`Cảm ơn ${name}! Tin nhắn của bạn đã được nhận. (This is a demo)`);
      contactForm.reset();
    });
  
    // Close mobile menu when clicking nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          const icon = menuToggle.querySelector('i');
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  });