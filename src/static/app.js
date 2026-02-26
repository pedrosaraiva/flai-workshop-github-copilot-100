document.addEventListener("DOMContentLoaded", () => {
  const activitiesList = document.getElementById("activities-list");
  const activitySelect = document.getElementById("activity");
  const signupForm = document.getElementById("signup-form");
  const messageDiv = document.getElementById("message");

  // Function to fetch activities from API
  async function fetchActivities() {
    try {
      const response = await fetch("/activities");
      const activities = await response.json();

      // Add extra activities (sports, artistic, intellectual)
      activities["Basketball"] = {
        description: "Join a friendly basketball game. All skill levels welcome.",
        schedule: "Saturday 10:00-12:00",
        max_participants: 15,
        participants: [],
      };
      activities["Swimming"] = {
        description: "Group swimming session at the local pool.",
        schedule: "Sunday 14:00-16:00",
        max_participants: 10,
        participants: [],
      };
      activities["Painting Workshop"] = {
        description: "Express yourself with colors in our painting workshop.",
        schedule: "Friday 18:00-20:00",
        max_participants: 12,
        participants: [],
      };
      activities["Photography Walk"] = {
        description: "Explore the city and capture moments with your camera.",
        schedule: "Saturday 16:00-18:00",
        max_participants: 8,
        participants: [],
      };
      activities["Chess Tournament"] = {
        description: "Compete in a friendly chess tournament.",
        schedule: "Sunday 10:00-13:00",
        max_participants: 16,
        participants: [],
      };
      activities["Book Club"] = {
        description: "Discuss the latest book selection with fellow readers.",
        schedule: "Thursday 19:00-20:30",
        max_participants: 20,
        participants: [],
      };

      // Clear loading message
      activitiesList.innerHTML = "";

      // Populate activities list
      Object.entries(activities).forEach(([name, details]) => {
        const activityCard = document.createElement("div");
        activityCard.className = "activity-card";

        const spotsLeft = details.max_participants - details.participants.length;

        activityCard.innerHTML = `
          <h4>${name}</h4>
          <p>${details.description}</p>
          <p><strong>Schedule:</strong> ${details.schedule}</p>
          <p><strong>Availability:</strong> ${spotsLeft} spots left</p>
        `;

        activitiesList.appendChild(activityCard);

        // Add option to select dropdown
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        activitySelect.appendChild(option);
      });
    } catch (error) {
      activitiesList.innerHTML = "<p>Failed to load activities. Please try again later.</p>";
      console.error("Error fetching activities:", error);
    }
  }

  // Handle form submission
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const activity = document.getElementById("activity").value;

    try {
      const response = await fetch(
        `/activities/${encodeURIComponent(activity)}/signup?email=${encodeURIComponent(email)}`,
        {
          method: "POST",
        }
      );

      const result = await response.json();

      if (response.ok) {
        messageDiv.textContent = result.message;
        messageDiv.className = "success";
        signupForm.reset();
      } else {
        messageDiv.textContent = result.detail || "An error occurred";
        messageDiv.className = "error";
      }

      messageDiv.classList.remove("hidden");

      // Hide message after 5 seconds
      setTimeout(() => {
        messageDiv.classList.add("hidden");
      }, 5000);
    } catch (error) {
      messageDiv.textContent = "Failed to sign up. Please try again.";
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      console.error("Error signing up:", error);
    }
  });

  // Initialize app
  fetchActivities();
});
