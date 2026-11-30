import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-xs">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <!-- Brand & Logo -->
        <div class="flex items-center gap-6">
          <a routerLink="/dashboard" class="flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 group-hover:shadow-indigo-500/30 transition-all duration-200">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">Invento</span>
                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/70">PRO</span>
              </div>
              <p class="text-[11px] text-slate-500 font-medium hidden sm:block">Enterprise Inventory Operations</p>
            </div>
          </a>

          <!-- Live Status Indicator -->
          <div class="hidden md:flex items-center gap-2 pl-4 border-l border-slate-200 text-xs text-slate-500">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span class="font-medium text-slate-600">MySQL Live Sync Active</span>
          </div>
        </div>

        <!-- Right Side: User & Actions -->
        @if (authService.currentUser(); as user) {
          <div class="flex items-center gap-3 sm:gap-4">
            <!-- User Pill Card -->
            <div class="flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 shadow-2xs">
              <div class="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white shadow-xs">
                {{ user.fullName.charAt(0).toUpperCase() }}
              </div>
              <div class="text-left hidden sm:block pr-1">
                <div class="flex items-center gap-1.5">
                  <p class="text-xs font-semibold text-slate-900 leading-none">{{ user.fullName }}</p>
                  <span class="text-[9px] font-semibold uppercase px-1.5 py-0.2 rounded bg-slate-200/80 text-slate-600">Admin</span>
                </div>
                <p class="text-[10px] text-slate-500 leading-tight truncate max-w-[150px] mt-0.5">{{ user.email }}</p>
              </div>
            </div>

            <!-- Logout Button -->
            <button
              (click)="onLogout()"
              class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 shadow-2xs transition-all duration-150"
              title="Sign Out"
            >
              <svg class="w-4 h-4 text-slate-400 group-hover:text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span class="hidden sm:inline">Logout</span>
            </button>
          </div>
        } @else {
          <!-- Unauthenticated Links -->
          <div class="flex items-center gap-3">
            <a
              routerLink="/login"
              class="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg transition-colors"
            >
              Sign In
            </a>
            <a
              routerLink="/register"
              class="text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg shadow-sm shadow-indigo-600/25 transition-all"
            >
              Get Started
            </a>
          </div>
        }
      </div>
    </header>
  `
})
export class NavbarComponent {
  authService = inject(AuthService);
  private toastService = inject(ToastService);

  onLogout(): void {
    this.authService.logout();
    this.toastService.info('You have been logged out successfully', 'Signed Out');
  }
}
