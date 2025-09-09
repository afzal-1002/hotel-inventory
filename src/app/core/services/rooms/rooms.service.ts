import { inject, Injectable } from '@angular/core';
import { Room, CreateRoomDto, RoomDTO } from '../../../features/rooms/room-data/room';
import { APP_SERVICE_CONFIG } from '../../../appconfig/appconfig.service';
import { AppConfig } from '../../../appconfig/appconfig.interface';
import { Inject } from '@angular/core';
import { HttpClient, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


export class RoomsService {
  // Mock room data
  // private mock


  private room: Room[] = [];
  roomList: Room[] = [];
  newRoom: Room = {
    roomNumber: '104',
    roomType: 'Deluxe',
    amenities: 'Wi-Fi, TV, Mini Bar',
    price: 150,
    photos: 'https://example.com/room101.jpg',
    checkinTime: new Date('2023-10-01T14:00:00'),
    checkoutTime: new Date('2023-10-02T12:00:00'),
    rating: 4.5
  }

  // rooms.service.ts
  constructor(private http: HttpClient, @Inject(APP_SERVICE_CONFIG) private config: AppConfig) { }
  // getRooms(): Observable<Room[]> {
  //   return this.http.get<Room[]>(`${this.config.apiUrl}/api/rooms`);
  // }

  getRooms(): Room[] {
    return [
      {
        roomNumber: '101',
        roomType: 'Deluxe',
        amenities: 'Wi-Fi, TV, Mini Bar',
        price: 150,
        photos: 'https://example.com/room101.jpg',
        checkinTime: new Date('2023-10-01T14:00:00'),
        checkoutTime: new Date('2023-10-02T12:00:00'),
        rating: 4.5
      },
      {
        roomNumber: '102',
        roomType: 'Standard',
        amenities: 'Wi-Fi, TV',
        price: 100,
        photos: 'https://example.com/room102.jpg',
        checkinTime: new Date('2023-10-01T14:00:00'),
        checkoutTime: new Date('2023-10-02T12:00:00'),
        rating: 4.0
      },
      {
        roomNumber: '103',
        roomType: 'Suite',
        amenities: 'Wi-Fi, TV, Mini Bar, Kitchenette',
        price: 250,
        photos: 'https://example.com/room103.jpg',
        checkinTime: new Date('2023-10-01T14:00:00'),
        checkoutTime: new Date('2023-10-02T12:00:00'),
        rating: 4.8
      }
    ];
  }

  // addRoom(room: CreateRoomDto): Observable<Room[]> {
  //   return this.http.post<Room[]>(`${this.config.apiUrl}/api/rooms`, room); // Match backend route
  // }

  addRoom(room: Room): Room[] {
    const newRoom = { ...room }; // Create a copy of the room object
    this.roomList = this.getRooms(); // Fetch existing rooms
    newRoom.roomNumber = (this.roomList.length + 101).toString(); // Assign a new room number
    this.roomList = [...this.roomList, newRoom]; // Add the new room to the list immutably
    return this.roomList;
  }

    updateRoom(room: CreateRoomDto): Observable < Room > {
      return this.http.put<Room>(`${this.config.apiUrl}/api/rooms` + room.roomNumber, room); // Match backend route
    }

    getRoomById(roomId: string): Observable < Room > {
      return this.http.get<Room>(`${this.config.apiUrl}/api/rooms/${roomId}`);
    }

    deleteRoom(roomId: string): Observable < void> {
      return this.http.delete<void>(`${this.config.apiUrl}/api/rooms/${roomId}`);
    }

    getPhotos(){
      const request = new HttpRequest('GET', `https://jsonplaceholder.typicode.com/photos`, {
        reportProgress: true,
        responseType: 'json'
      });
      return this.http.request(request);
    }

  }
