import {Component, HostListener, Input} from '@angular/core';
import {FormControl} from "@angular/forms";

@Component({
  selector: 'app-image-upload',
  templateUrl: './image-upload.component.html',
  styleUrls: ['./image-upload.component.scss']
})
export class ImageUploadComponent {

  @Input() imageFormControl: FormControl<File | null> | undefined;
  file: File | null = null;

  @HostListener('change', ['$event.target.files']) emitFiles( event: FileList ) {
    this.file = event && event.item(0);
    this.imageFormControl?.setValue(this.file);
  }
}
