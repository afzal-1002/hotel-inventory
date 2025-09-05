import { inject, Injectable } from '@angular/core';
import { Room , CreateRoomDto} from '../../features/rooms/room-data/room';
import { environment } from '../../../../environments/environment';
import { APP_SERVICE_CONFIG } from '../../appconfig/appconfig.service';
import { AppConfig } from '../../appconfig/appconfig.interface';
import { Inject } from '@angular/core';
import { HttpClient, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


export class RoomsService {

  roomList: Room[] = [];

  // rooms.service.ts
  constructor(private http: HttpClient, @Inject(APP_SERVICE_CONFIG) private config: AppConfig) { }
  getRooms(): Observable<Room[]> {
    return this.http.get<Room[]>(`${this.config.apiUrl}/api/rooms`);
  }

  addRoom(room: CreateRoomDto): Observable<Room[]> {
    return this.http.post<Room[]>(`${this.config.apiUrl}/api/rooms`, room); // Match backend route
  }

  updateRoom(room: CreateRoomDto): Observable<Room> {
    return this.http.put<Room>(`${this.config.apiUrl}/api/rooms` + room.roomNumber, room); // Match backend route
  }

  getRoomById(roomId: string): Observable<Room> {
    return this.http.get<Room>(`${this.config.apiUrl}/api/rooms/${roomId}`);
  }

  deleteRoom(roomId: string): Observable<void> {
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
