import {Routes} from '@angular/router';
import {CreateViewComponent} from '@app/views/create-view/create-view.component';
import {UserListComponent} from '@app/views/user-list/user-list.component';
import {ShowUserComponent} from '@app/views/show-user/show-user.component';
import {EditViewComponent} from '@app/views/edit-view/edit-view.component';

export const routes: Routes = [
  {
    path: "",
    loadComponent: () => UserListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "show/:id",
    loadComponent: () => ShowUserComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "create",
    loadComponent: () => CreateViewComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "edit/:id",
    loadComponent: () => EditViewComponent,
    canActivate: [AuthGuard]
  }
];
