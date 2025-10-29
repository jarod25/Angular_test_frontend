import { Component, inject, OnInit, signal } from '@angular/core';
import {TableModule, TablePageEvent} from 'primeng/table';
import { CommonModule } from '@angular/common';
import { UserService } from '@app/services/user.service';
import { User } from '@app/interfaces/models/user';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { ConfirmationService, SortEvent } from 'primeng/api';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { HttpClientModule } from '@angular/common/http';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  standalone: true,
  imports: [TableModule, CommonModule, ButtonModule, ConfirmPopupModule, HttpClientModule, TranslatePipe],
  providers: [UserService, ConfirmationService],
})
export class UserListComponent implements OnInit {
  private router = inject(Router);
  private userService = inject(UserService);
  private confirmationService = inject(ConfirmationService);
  private translate = inject(TranslateService);

  protected users = signal<User[]>([]);
  protected originalUsers: User[] = [];
  protected first = 0;
  protected rows = 10;
  protected totalRecords = signal<number>(0);
  protected numPage = signal<number>(0);
  protected totalPages = signal<number>(0);
  protected sortField: string = '';
  protected sortOrder: number = 0;
  protected currentPageReportTemplate = '';

  public ngOnInit() {
    this.userService.list().subscribe({
      next: (users: User[]) => {
        this.users.set(users);
        this.originalUsers = [...users];
        this.totalRecords.set(users.length);
      },
      error: (err) => {
        console.error('Error fetching user list:', err);
      },
    });

    this.translate.get('PAGINATOR.CURRENT_PAGE_REPORT_TEMPLATE').subscribe(template => {
      this.currentPageReportTemplate = template;
    });

    this.translate.onLangChange.subscribe(() => {
      this.translate.get('PAGINATOR.CURRENT_PAGE_REPORT_TEMPLATE').subscribe(template => {
        this.currentPageReportTemplate = template;
      });
    });
  }

  protected onSort(event: SortEvent) {
    this.sortField = event.field ?? '';
    this.sortOrder = event.order ?? 0;

    if (this.sortOrder === 0) {
      this.users.set([...this.originalUsers]);
    } else {
      const data = [...this.users()];

      data.sort((a, b) => {
        let val1 = a[this.sortField as keyof User];
        let val2 = b[this.sortField as keyof User];

        if (val1 == null) val1 = '';
        if (val2 == null) val2 = '';

        let result;

        if (typeof val1 === 'string' && typeof val2 === 'string') {
          result = val1.localeCompare(val2);
        } else if (typeof val1 === 'number' && typeof val2 === 'number') {
          result = val1 - val2;
        } else {
          result = val1.toString().localeCompare(val2.toString());
        }

        return this.sortOrder === 1 ? result : -result;
      });

      this.users.set(data);
    }
  }

  protected create() {
    this.router.navigate(['create']).then((r) => console.log('Navigation to create user successful:', r));
  }

  protected show(userId: number) {
    this.router.navigate(['show', userId]).then((r) => console.log('Navigation to show user successful:', r));
  }

  protected edit(userId: number) {
    this.router.navigate(['edit', userId]).then((r) => console.log('Navigation to edit user successful:', r));
  }

  protected delete(event: Event, userId: number) {
    forkJoin({
      message: this.translate.get('CONFIRM_DELETE'),
      acceptLabel: this.translate.get('DELETE'),
      rejectLabel: this.translate.get('CANCEL'),
    }).subscribe(translations => {
      this.confirmationService.confirm({
        target: event.target as EventTarget,
        message: translations.message,
        icon: 'pi pi-info-circle',
        rejectButtonProps: {
          label: translations.rejectLabel,
          severity: 'secondary',
          outlined: true,
        },
        acceptButtonProps: {
          label: translations.acceptLabel,
          severity: 'danger',
        },
        accept: () => {
          this.userService.delete(userId).subscribe({
            next: () => {
              this.users.set(this.users().filter((user) => user.id !== userId));
            },
            error: (err) => {
              console.error('Error deleting user:', err);
            },
          });
        },
        reject: () => {
          console.log("User deletion cancelled");
        },
      });
    });
  }

  protected pageChange(event: TablePageEvent) {
    this.first = event.first;
    this.rows = event.rows;
    this.numPage.set(Math.floor(this.first / this.rows) + 1);
    this.totalPages.set(Math.ceil(this.totalRecords() / this.rows));
  }
}
