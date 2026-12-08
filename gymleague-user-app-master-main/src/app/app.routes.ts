import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Feed } from './feed/feed';
import { Game } from './game/game';
import { About } from './about/about';
import { Profile } from './profile/profile';
import { Profilesettings } from './profilesettings/profilesettings';
import { Planer } from './planer/planer';
import { Events } from './events/events';
import { Chatoverview } from './chatoverview/chatoverview';
import { Notifications } from './notifications/notifications';
import { authGuard } from './auth.guard';
import { Lockscreen } from './lockscreen/lockscreen';
import { Training } from './training/training';
import { Chattemplate } from './components/chattemplate/chattemplate';


export const routes: Routes = [
    {path: '',
    component: Lockscreen
    },
    {
    path: 'profiles',
    component: Home,
    canActivate: [authGuard] }, //add to all protected files
    {
    path: 'feed',
    component: Feed,
    canActivate: [authGuard] },
    {
    path: 'game',
    component: Game,
    canActivate: [authGuard] },
    {
    path: 'about',
    component: About },
    {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard] },
    {
    path: 'planer',
    component: Planer,
    canActivate: [authGuard]
},
{
    path: 'training/:planid',
    component: Training,
    canActivate: [authGuard]
},
    {
    path: 'events',
    component: Events,
    canActivate: [authGuard] },
    {
    path: 'settings',
    component: Profilesettings,
    canActivate: [authGuard] },
    {
    path: 'chats',
    component: Chatoverview,
    canActivate: [authGuard] },
    {
    path: 'notifications',
    component: Notifications,
    canActivate: [authGuard]
    },
    {
    path: 'chattemplate/:subject',
    component: Chattemplate,
    canActivate: [authGuard]
    }
];
