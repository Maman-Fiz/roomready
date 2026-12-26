
function checkRoomReadiness(cleaningStatus, criticalMaintenanceIssue, bedIsMade) {
    if (cleaningStatus === "Completed" &&
        criticalMaintenanceIssue === false &&
        bedIsMade === true
        
    ) {
        return "Ready";
    } else {
        return "Not Ready";
    }

}

module.exports = checkRoomReadiness;
