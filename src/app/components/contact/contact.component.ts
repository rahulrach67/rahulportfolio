import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = signal(false);
  sending = signal(false);
  success = signal(false);
  emailCopied = signal(false);

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() { return this.contactForm.controls; }

  copyEmail(): void {
    navigator.clipboard?.writeText('rahulrach67@gmail.com').then(() => {
      this.emailCopied.set(true);
      setTimeout(() => this.emailCopied.set(false), 2000);
    });
  }

  onSubmit() {
    this.submitted.set(true);
    if (this.contactForm.invalid) return;

    this.sending.set(true);
    setTimeout(() => {
      this.sending.set(false);
      this.success.set(true);
      this.contactForm.reset();
      this.submitted.set(false);
      setTimeout(() => this.success.set(false), 5000);
    }, 1500);
  }
}
