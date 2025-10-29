import {Component, inject, OnInit, signal} from '@angular/core';
import {CardModule} from 'primeng/card';
import {User} from '@app/interfaces/models/user';
import {UserService} from '@app/services/user.service';
import {Location, NgIf} from '@angular/common';
import {ActivatedRoute} from '@angular/router';
import {Button} from 'primeng/button';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-show-user',
  templateUrl: './show-user.component.html',
  standalone: true,
  imports: [CardModule, NgIf, Button, TranslatePipe]
})
export class ShowUserComponent implements OnInit {

  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private location = inject(Location);

  protected userId = signal<number>(0);
  protected user = signal<User | null>(null);


  public ngOnInit(): void {
    this.userId.set(Number(this.route.snapshot.paramMap.get('id')));

    const id = this.userId();
    if (id === null) {
      this.user.set(null);
      console.error('User ID is required to show user details.');
      return;
    }
    this.userService.show(id).subscribe({
      next: user => this.user.set(user),
      error: () => {
        this.user.set(null);
      }
    });
  }

  protected goBack() {
    if (this.location) {
      this.location.back();
    } else {
      console.warn('Location service is not available to go back.');
    }
  }
}
