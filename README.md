# RoomReady

RoomReady is a JavaScript prototype that checks whether a room is ready for a resident. A room is marked `Ready` when cleaning is complete, there are no critical maintenance issues, and the bed is made. Otherwise, it is marked `Not Ready`.

## Run the application

    node roomReady.js

## Run the tests

    node --test roomReady.test.js

Five automated tests check the same readiness function the application uses.