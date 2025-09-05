import { Component, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { OnInit } from '@angular/core';
import { Room } from '../room-data/room'
import { DatePipe, LowerCasePipe, CurrencyPipe, NgFor, UpperCasePipe, NgIf } from '@angular/common';
import { EventEmitter } from '@angular/core';
import { ChangeDetectionStrategy } from '@angular/core';


@Component({
  selector: 'app-room-list',
  imports: [NgFor, DatePipe, UpperCasePipe, CurrencyPipe],
  templateUrl: './room-list.component.html',
  styleUrl: './room-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoomListComponent implements OnInit, OnChanges {


  // Sample room data
  @Input() rooms: Room[] = [];
  @Input() title: string = 'Available Rooms';
  @Output() selectedRoom = new EventEmitter<Room>();

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Changes detected:', changes);
    if (changes['title']) {
      this.title = changes['title'].currentValue.toUpperCase();
    }
  }

  ngOnInit(): void {
    // Initialization logic can go here
  }

  selectedRoomHandler(room: Room): void {
    console.log('Room selected in child:', room);
    this.selectedRoom.emit(room);
    this.title = 'Selected Room: ' + room.roomType + ' - ' + room.roomNumber;
  }
}





