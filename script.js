
      <script>
            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                  anchor.addEventListener('click', function (e) {
                        e.preventDefault();
                        const target = document.querySelector(this.getAttribute('href'));
                        if (target) {
                              target.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start'
                              });
                        }
                  });
            });

            // Form validation and submission
            const applicationForm = document.getElementById('applicationForm');
            const successModal = document.getElementById('successModal');
            const mainContent = document.getElementById('mainContent');
            const dashboard = document.getElementById('dashboard');
            const loginBtn = document.getElementById('loginBtn');
            const logoutBtn = document.getElementById('logoutBtn');
            const viewDashboardBtn = document.getElementById('viewDashboard');

            // Check if user is logged in (has application data)
            function checkLoginStatus() {
                  const applicationData = localStorage.getItem('applicationData');
                  if (applicationData) {
                        const data = JSON.parse(applicationData);
                        document.getElementById('studentName').textContent = data.firstName + ' ' + data.lastName;
                        document.getElementById('applicationId').textContent = 'HU-2024-' + Math.floor(Math.random() * 10000);
                        document.getElementById('submissionDate').textContent = new Date().toLocaleDateString();
                        document.getElementById('selectedProgram').textContent = data.program;
                        document.getElementById('settingsEmail').value = data.email;
                        document.getElementById('settingsPhone').value = data.phone;
                        return true;
                  }
                  return false;
            }

            // Show dashboard if logged in
            if (checkLoginStatus()) {
                  mainContent.style.display = 'none';
                  dashboard.style.display = 'block';
            }

            // Login button click
            loginBtn.addEventListener('click', function (e) {
                  e.preventDefault();
                  if (checkLoginStatus()) {
                        mainContent.style.display = 'none';
                        dashboard.style.display = 'block';
                  } else {
                        document.getElementById('application').scrollIntoView({
                              behavior: 'smooth',
                              block: 'start'
                        });
                  }
            });

            // Logout button click
            logoutBtn.addEventListener('click', function () {
                  dashboard.style.display = 'none';
                  mainContent.style.display = 'block';
            });

            // View dashboard button click
            viewDashboardBtn.addEventListener('click', function () {
                  successModal.style.display = 'none';
                  mainContent.style.display = 'none';
                  dashboard.style.display = 'block';
            });

            // Form submission
            applicationForm.addEventListener('submit', function (e) {
                  e.preventDefault();

                  // Reset error messages
                  document.querySelectorAll('.error-message').forEach(msg => {
                        msg.style.display = 'none';
                  });

                  // Validate form
                  let isValid = true;
                  const requiredFields = applicationForm.querySelectorAll('[required]');

                  requiredFields.forEach(field => {
                        if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
                              const errorMsg = field.parentElement.querySelector('.error-message');
                              if (errorMsg) {
                                    errorMsg.style.display = 'block';
                              }
                              isValid = false;
                        }
                  });

                  // Validate email format
                  const emailField = document.getElementById('email');
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailRegex.test(emailField.value)) {
                        emailField.parentElement.querySelector('.error-message').style.display = 'block';
                        isValid = false;
                  }

                  if (isValid) {
                        // Store application data
                        const applicationData = {
                              firstName: document.getElementById('firstName').value,
                              lastName: document.getElementById('lastName').value,
                              email: document.getElementById('email').value,
                              phone: document.getElementById('phone').value,
                              dob: document.getElementById('dob').value,
                              citizenship: document.getElementById('citizenship').value,
                              address: document.getElementById('address').value,
                              city: document.getElementById('city').value,
                              country: document.getElementById('country').value,
                              program: document.getElementById('program').value,
                              education: document.getElementById('education').value,
                              essay: document.getElementById('essay').value,
                              submissionDate: new Date().toISOString()
                        };

                        localStorage.setItem('applicationData', JSON.stringify(applicationData));

                        // Show success modal
                        successModal.style.display = 'flex';

                        // Update dashboard with new data
                        document.getElementById('studentName').textContent = applicationData.firstName + ' ' + applicationData.lastName;
                        document.getElementById('applicationId').textContent = 'HU-2024-' + Math.floor(Math.random() * 10000);
                        document.getElementById('submissionDate').textContent = new Date().toLocaleDateString();
                        document.getElementById('selectedProgram').textContent = document.getElementById('program').options[document.getElementById('program').selectedIndex].text;
                        document.getElementById('settingsEmail').value = applicationData.email;
                        document.getElementById('settingsPhone').value = applicationData.phone;

                        // Reset form
                        applicationForm.reset();
                  }
            });

            // Dashboard tab switching
            document.querySelectorAll('.menu-item').forEach(item => {
                  item.addEventListener('click', function () {
                        // Remove active class from all menu items and tabs
                        document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
                        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

                        // Add active class to clicked menu item
                        this.classList.add('active');

                        // Show corresponding tab
                        const tabId = this.getAttribute('data-tab');
                        document.getElementById(tabId).classList.add('active');
                  });
            });

            // Close modal when clicking outside
            window.addEventListener('click', function (e) {
                  if (e.target === successModal) {
                        successModal.style.display = 'none';
                  }
            });
      </script>