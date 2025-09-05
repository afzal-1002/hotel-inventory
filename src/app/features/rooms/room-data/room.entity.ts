export class Room {
  constructor(
    public roomNumber: string,
    public roomType: string,
    public amenities: string,
    public price: number,
    public photos: string,
    public checkinTime: Date,
    public checkoutTime: Date,
    public rating: number
  ) {}
}