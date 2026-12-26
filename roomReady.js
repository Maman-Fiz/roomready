const checkRoomReadiness = require("./readiness.js");

let rooms = [
    {
        roomNumber: 101,
        cleaningStatus: "Completed",
        criticalMaintenanceIssue: false,
        bedIsMade: true
    },
    {
        roomNumber: 102,
        cleaningStatus: "Completed",
        criticalMaintenanceIssue: false,
        bedIsMade: true

    },
    {
        roomNumber: 103,
        cleaningStatus: "Completed",
        criticalMaintenanceIssue: true,
        bedIsMade: true

    }
]



for (let room of rooms) {
    let roomStatus = checkRoomReadiness(
        room.cleaningStatus,
        room.criticalMaintenanceIssue,
        room.bedIsMade
    );


    console.log(room.roomNumber, roomStatus);
}

