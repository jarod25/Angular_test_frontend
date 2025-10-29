import {Location} from '@angular/common';
import {Component, inject, input, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Button} from 'primeng/button';
import {UserService} from '@app/services/user.service';
import {Router} from '@angular/router';
import {firstValueFrom, Subscription} from 'rxjs';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-create-or-update',
  standalone: true,
  imports: [Button, ReactiveFormsModule, TranslatePipe],
  templateUrl: './create-or-update.component.html',
})
export class CreateOrUpdateComponent implements OnInit, OnDestroy {

  private userService = inject(UserService);
  private router = inject(Router);
  private location = inject(Location);

  private subscription?: Subscription;
  private isEditMode = false;

  protected form = new FormGroup({
    firstname: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50)
    ]),
    lastname: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50)
    ]),
  });

  public userId = input<number | null>(null);

  public ngOnInit(): void {
    const userId = this.userId();

    this.isEditMode = !!userId;

    if (this.isEditMode && userId) {
      this.loadUser(userId);
    }
  }

  public ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  protected async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const {firstname, lastname} = this.form.value;

    if (!firstname || !lastname) {
      console.error('Firstname and lastname are required.');
      return;
    }

    const userId = this.userId();

    const save$ = this.isEditMode && userId
      ? this.userService.update(userId, firstname, lastname)
      : this.userService.create(firstname, lastname);

    await firstValueFrom(save$);

    this.router.navigate(['']).then();
  }

  protected goBack() {
    if (this.location) {
      this.location.back();
    } else {
      console.warn('Location service is not available to go back.');
    }
  }

  private loadUser(id: number): void {
    this.subscription = this.userService.show(id).subscribe({
      next: user => this.form.patchValue(user),
      error: err => console.error('Error fetching user:', err),
    });
  }
}
