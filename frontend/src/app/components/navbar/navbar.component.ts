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
    <header class="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <!-- Logo & Branding -->
        <div class="flex items-center gap-3">
          <a routerLink="/dashboard" class="flex items-center gap-2.5 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <span class="font-extrabold text-xl tracking-tight text-white">Invento</span>
                <span class="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">IMS</span>
              </div>
              <p class="text-[11px] text-slate-400 font-normal hidden sm:block">Inventory Management System</p>
            </div>
          </a>
        </div>

        <!-- Right Side: User Profile & Logout -->
        @if (authService.currentUser(); as user) {
          <div class="flex items-center gap-3 sm:gap-4">
            <!-- User Info Pill -->
            <div class="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-200">
              <div class="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white shadow-inner">
                {{ user.fullName.charAt(0).toUpperCase() }}
              </div>
              <div class="text-left hidden sm:block">
                <p class="text-xs font-semibold text-slate-100 leading-none">{{ user.fullName }}</p>
                <p class="text-[10px] text-slate-400 leading-tight truncate max-w-[140px]">{{ user.email }}</p>
              </div>
            </div>

            <!-- Logout Button -->
            <button
              (click)="onLogout()"
              class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-rose-500/20 hover:border-rose-500/40 border border-slate-700/70 transition-all duration-200"
              title="Sign Out"
            >
              <svg class="w-4 h-4 text-slate-400 group-hover:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span class="hidden sm:inline">Logout</span>
            </button>
          </div>
        } @else {
          <!-- Unauthenticated links -->
          <div class="flex items-center gap-3">
            <a
              routerLink="/login"
              class="text-xs font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              Sign In
            </a>
            <a
              routerLink="/register"
              class="text-xs font-medium text-white bg-cyan-600 hover:bg-cyan-500 px-3.5 py-1.5 rounded-lg shadow-md shadow-cyan-600/20 transition-all"
            >
              Sign Up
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
    this.toastService.info('You have been logged out successfully', 'Logged Out');
  }
}
