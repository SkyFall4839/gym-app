import { Routes } from '@angular/router';
import { Lockscreen } from './lockscreen/lockscreen';
import { Stats } from './stats/stats';
import { Feed } from './feed/feed';
import { Authent } from './authent/authent';
import { Creator } from './creator/creator';
import { Events } from './events/events';
import { Profile } from './profile/profile';
import { Profilesettings } from './profilesettings/profilesettings';
import { About } from './about/about';
import { Chatoverview } from './chatoverview/chatoverview';
import { Notifications } from './notifications/notifications';
import { Chattemplate } from './components/chattemplate/chattemplate';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: Lockscreen },
  { path: 'stats', component: Stats, canActivate: [authGuard] },
  { path: 'feed', component: Feed, canActivate: [authGuard] },
  { path: 'authent', component: Authent, canActivate: [authGuard] },
  { path: 'creating', component: Creator, canActivate: [authGuard] },
  { path: 'events', component: Events, canActivate: [authGuard] },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'profilesettings', component: Profilesettings, canActivate: [authGuard] },
  { path: 'about', component: About, canActivate: [authGuard] },
  { path: 'chats', component: Chatoverview, canActivate: [authGuard] },
  { path: 'notifications', component: Notifications, canActivate: [authGuard] },
  { path: 'chattemplate/:subject', component: Chattemplate, canActivate: [authGuard] },
];
