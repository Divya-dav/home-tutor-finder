document.getElementById("searchBtn").addEventListener("click", async () => {
    const subject = document.getElementById("subject").value;
    const city = document.getElementById("city").value;
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch(`http://localhost:5000/api/tutors?subject=${subject}&city=${city}`);
        const tutors = await response.json();

        resultsDiv.innerHTML = "";
        if (tutors.length === 0) {
            resultsDiv.innerHTML = "<p>No tutors found.</p>";
            return;
        }

        tutors.forEach(tutor => {
            const card = document.createElement("div");
            card.classList.add("tutor-card");
            card.innerHTML = `
                <img src="${tutor.image || 'https://via.placeholder.com/80'}" alt="Tutor Image">
                <h3>${tutor.user?.name || 'No Name'}</h3>
                <p>Subject: ${tutor.subject}</p>
                <p>City: ${tutor.city}</p>
                <p>Hourly Rate: ₹${tutor.hourlyRate || 'N/A'}</p>
                <p>Email: ${tutor.user?.email || 'N/A'}</p>
            `;
            resultsDiv.appendChild(card);
        });
    } catch (error) {
        resultsDiv.innerHTML = "<p>Error fetching tutors.</p>";
        console.error(error);
    }
});
