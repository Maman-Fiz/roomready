
let rooms = [
    {roomNumber: 101,
    cleaningStatus: "Completed",
    criticalMaintenanceIssue: false,
    bedIsMade: true
},
    {roomNumber: 102,
    cleaningStatus: "Completed",
    criticalMaintenanceIssue: false,
    bedIsMade: true

},
    {roomNumber: 103,
    cleaningStatus: "Completed",
    criticalMaintenanceIssue: true,
    bedIsMade: true

    }
]
for (let room of rooms){
     let roomStatus ;
     if (room.cleaningStatus === "Completed" && 
        room.criticalMaintenanceIssue === false &&
        room.bedIsMade === true) {
        roomStatus = "Ready";
    } else {
        roomStatus = "Not Ready";
}
console.log(room.roomNumber, roomStatus);
}

