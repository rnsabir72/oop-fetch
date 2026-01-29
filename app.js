class UserApp {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
    this.output = document.getElementById("output");
    this.button = document.getElementById("toggleBtn");
    this.usersLoaded = false; // track if users are displayed

    // attach event listener
    this.button.addEventListener("click", () => this.toggleUsers());
  }

  // Fetch data from API
  async fetchUsers() {
    try {
      let response = await fetch(this.apiUrl);
      let data = await response.json();

      // Add local image paths for each user
      data = data.map((user, index) => {
        user.photo = `images/user${index + 1}.jpeg`; // change extension if needed
        return user;
      });

      return data;
    } catch (error) {
      console.log("Error:", error);
    }
  }

  // Display users on page
  displayUsers(users) {
    this.output.innerHTML = "";

    users.forEach(user => {
      this.output.innerHTML += `
        <div class="user">
          <div class="user-content">
            <div class="user-details">
              <h3>${user.name}</h3>
              <p>Email: ${user.email}</p>
              <p>City: ${user.address.city}</p>
            </div>
            <img src="${user.photo}" alt="${user.name}'s photo" class="user-photo" />
          </div>
        </div>
      `;
    });
  }

  // Toggle load/hide users
  async toggleUsers() {
    if (!this.usersLoaded) {
      // Load users
      let users = await this.fetchUsers();
      this.displayUsers(users);
      this.button.textContent = "Hide Users";
      this.usersLoaded = true;
    } else {
      // Hide users
      this.output.innerHTML = "";
      this.button.textContent = "Load Users";
      this.usersLoaded = false;
    }
  }
}

// Create object
let userApp = new UserApp("https://jsonplaceholder.typicode.com/users");
