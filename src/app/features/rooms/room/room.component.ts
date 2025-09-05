import { ChangeDetectionStrategy, Component, DoCheck } from '@angular/core';
import { OnInit } from '@angular/core';
import { Room, CreateRoomDto } from '../room-data/room'
import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { NgClass, NgStyle } from '@angular/common';
import { DatePipe, UpperCasePipe, LowerCasePipe, TitleCasePipe, CurrencyPipe } from '@angular/common';
import { DecimalPipe, PercentPipe, JsonPipe, SlicePipe, AsyncPipe } from '@angular/common';
import { User } from '../../users/user/users';
import { RoomListComponent } from '../room-list/room-list.component';
import { RoomsService } from '../../../services/rooms/rooms.service';
import { Observable } from 'rxjs';
import { HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-room',
  imports: [RoomListComponent, NgIf, CurrencyPipe, SlicePipe],
  templateUrl: './room.component.html',
  styleUrl: './room.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoomComponent implements OnInit, DoCheck {

  // Sample room data
  roomsList: Room[] = [];

  // Sample Observable data
  stream = new Observable(observe => {
    observe.next('Observable stream initialized');
    observe.next('users');
    observe.next('users1');
    observe.complete();
  });



  selectedRoomDetails: Room | null = null;
  selectedRoom: Room | null = null;
  title: string = '';

  constructor(private roomService: RoomsService) { }

  ngDoCheck(): void {
    console.log('Change detection triggered in RoomComponent');
  }

  ngOnInit(): void {
    // Initialization logic can go here
    // this.roomService.getRooms().subscribe( {
    //   next: (rooms: Room[]) => {
    //     console.log('Rooms fetched:', rooms);
    //     this.roomsList = rooms;
    //     if (rooms.length > 0) {
    //       this.selectedRoomDetails = rooms[0]; // Default to the first room
    //     }
    //   },
    //   error: (error) => {
    //     console.error('Error fetching rooms:', error);
    //     this.roomsList = []; // Reset roomsList on error
    //     this.selectedRoomDetails = null; // Reset selected room details
    //   },
    //   complete: () => {
    //     console.log('Room fetching completed');
    //   }
    // }
    // );

    this.roomService.getRooms().subscribe(rooms => {
      if (rooms && rooms.length > 0) {
        this.roomsList = rooms;
        this.selectedRoomDetails = rooms[0];
      } else {
        this.roomsList = [];
        this.selectedRoomDetails = null;
      }
    });

    // this.stream.subscribe(data => { console.log('Stream data:', data); });

    if (this.selectedRoomDetails) {
      this.selectedRoomDetails = null; // Default to the first room
    }
  }

  toggle(): void { console.log('Toggle function called'); }

  onRoomSelected(room: Room): void {
    this.selectedRoomDetails = room;
    console.log('Room selected in parent:', room);


    // You can set this.room = room or perform other actions

  }

  addRoom(): void {
    console.log('Add room button clicked');
    // Logic to add a new room can be implemented here
    const newRoom: CreateRoomDto =
    {
      roomNumber: '10',
      roomType: 'Deluxe Room',
      amenities: 'Air Conditioner, Free Wi-Fi, TV, Bathroom, Kitchen',
      price: 500,
      photos:
        'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=800&q=60',
      checkinTime: new Date('11-Nov-2021'),
      checkoutTime: new Date('12-Nov-2021'),
      rating: 4.5,
    };

    this.roomService.addRoom(newRoom).subscribe((data) => {
      this.roomsList = data;
    });


    // Select the newly added room
    console.log('New room added:', this.selectedRoomDetails);

    this.title = 'New Room Added';
  }

  updateRoom(): void {

    const updateRoom: CreateRoomDto =
    {
      roomNumber: '10',
      roomType: 'Deluxe Room',
      amenities: 'Air Conditioner, Free Wi-Fi, TV, Bathroom, Kitchen',
      price: 500,
      photos:
        'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=800&q=60',
      checkinTime: new Date('11-Nov-2021'),
      checkoutTime: new Date('12-Nov-2021'),
      rating: 4.5,
    };
    this.roomService.updateRoom(updateRoom).subscribe((data) => {
      this.roomsList.push(data);
    });
  }

  totalBytes: number = 0;

  getPhotos() {
    this.roomService.getPhotos().subscribe((event) => {
      switch (event.type) {
        case HttpEventType.Sent:
          console.log('Request sent');
          break;
        case HttpEventType.ResponseHeader:
          console.log('Response header received');
          break;
        case HttpEventType.DownloadProgress:
          const percentDone = Math.round((100 * event.loaded) / event.total!);
          this.totalBytes += event.loaded || 0; // Store total bytes for later use
          console.log(`Download in progress: ${percentDone}% done`);
          break;
        case HttpEventType.Response:
          console.log('Response received:', event.body);
          this.roomsList = event.body as Room[]; // Assuming the response body is an array
          break;  
      };
    });
  }
}
