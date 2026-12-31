
        const button = document.getElementById("check-room");
        const status = document.getElementById("room-status");

        button.addEventListener("click", () => {
            const cleaningComplete = document.getElementById("cleaning-complete").checked;
            const bedIsMade = document.getElementById("bed-made").checked;
            const criticalMaintenanceIssue = document.getElementById("critical-issue").checked;

            let cleaningStatus;

            if (cleaningComplete === true) {
                cleaningStatus = "Completed";
            } else {
                cleaningStatus = "Pending";
            }
            const roomStatus = checkRoomReadiness(
                cleaningStatus,
                criticalMaintenanceIssue,
                bedIsMade
            );

            status.textContent = `Room status: ${roomStatus}`;
      

        if (roomStatus === "Ready") {
            status.className = "ready";
        } else {
            status.className = "not-ready";
        }

          });
