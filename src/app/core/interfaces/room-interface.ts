export interface RoomInterface {
    rommNumber: string;
    roomType: string;
    amenities: string;
    price: number;
    photos: string;
    checkinTime: Date;
    checkoutTime: Date;
    rating?: number; // Optional property
}
