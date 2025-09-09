import { RoomInterface } from '../../interfaces/room-interface';

export class Room implements RoomInterface {
    constructor(
        public rommNumber: string,
        public roomType: string,
        public amenities: string,
        public price: number,
        public photos: string,
        public checkinTime: Date,
        public checkoutTime: Date,
        public rating?: number
    ) { }

    // You can add methods related to Room here if needed
    rooms: Room[] = [];

    setRooms(rooms: Room[]) {
        this.rooms = rooms;
    }

    getRooms(): Room[] {
        return this.rooms;
    }   
}
