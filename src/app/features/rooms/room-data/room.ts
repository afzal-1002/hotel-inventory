


export interface Room {
  roomNumber: string;
  roomType: string;
  amenities: string;
  price: number;
  photos: string;
  checkinTime: Date;
  checkoutTime: Date;
  rating: number;
}

export interface RoomDTO {
  roomType: string;
  amenities: string;
  price: number;
  photos: string;
  checkinTime: Date;
  checkoutTime: Date;
  rating: number;
}

export interface CreateRoomDto {
    roomNumber: string;
    roomType: string;
    amenities: string;
    price: number;
    photos: string;
    checkinTime: Date;
    checkoutTime: Date;
    rating: number;
}

export interface CreateRoomDto {
    roomNumber: string;
    roomType: string;
    amenities: string;
    price: number;
    photos: string;
    checkinTime: Date;
    checkoutTime: Date;
    rating: number;
}



// export interface RoomList {
//   info: RoomInfo;
//   details: RoomDetails;
//   pricing: RoomPricing;
//   availability: RoomAvailability;
//   review?: RoomReview;
//   media?: RoomMedia;
// }
// export interface RoomDetails {
//   description: string;
//   amenities?: string[];
//   maxGuests?: number;
//   bedType?: string;
//   roomSize?: string;
//   floorNumber?: number;
//   isSmokingAllowed?: boolean;
// }
// export interface RoomInfo {
//   id: number;
//   hotelName: string;
//   roomType: string;
// }
// export interface RoomPricing {
//   price: number;
//   discount?: number;
//   taxIncluded?: boolean;
//   cancellationPolicy?: string;
//   paymentOptions?: string[];
//   isRefundable?: boolean;
// }
// export interface RoomAvailability {
//   available: boolean;
//   checkInTime?: string;
//   checkOutTime?: string;
//   minimumStay?: number;
//   maximumStay?: number;
//   bookingWindow?: string;
// }
// export interface RoomReview {
//   rating?: number;
//   reviews?: string[];
// }
// export interface RoomMedia {
//   imageUrl?: string;
//   videoUrl?: string;
//   gallery?: string[];
// }   


// export interface RoomList {
//     id: number;
//     hotelName: string;
//     roomType: string;
//     price: number;
//     available: boolean;
//     description: string;
//     checkInTime?: Date;
//     checkOutTime?: Date;
//     minimumStay?: number;
//     maximumStay?: number;
//     bookingWindow?: string;
//     amenities?: string[];
//     maxGuests?: number;
//     bedType?: string;
//     roomSize?: string;
//     floorNumber?: number;
//     isSmokingAllowed?: boolean;
//     cancellationPolicy?: string;
//     paymentOptions?: string[];
//     isRefundable?: boolean;
//     rating?: number;
//     reviews?: string[];
//     gallery?: string[];
//     videoUrl?: string;
//     imageUrl: string;
// }