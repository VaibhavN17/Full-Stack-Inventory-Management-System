import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ToastService } from '../../services/toast.service';
import { DashboardSummary, Product, ProductRequest, ProductStatus } from '../../models/product.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Inventory Dashboard
            <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Live Stock
            </span>
          </h1>
          <p class="text-sm text-slate-400 mt-1">
            Real-time stock tracking, categorization, and valuation metrics
          </p>
        </div>

        <button
          (click)="openCreateModal()"
          class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-600/25 active:scale-95 transition-all duration-200"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Product</span>
        </button>
      </div>

      <!-- Top Summary Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <!-- Card 1: Total Products -->
        <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700/80 transition-all duration-300">
          <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-all"></div>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Products</p>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-white mt-1.5">{{ summary.totalProducts }}</h3>
            </div>
            <div class="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-sm">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
            <span class="text-cyan-400 font-medium">{{ summary.inStockCount }} in stock</span>
            <span>across all categories</span>
          </div>
        </div>

        <!-- Card 2: Low Stock Items -->
        <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700/80 transition-all duration-300">
          <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-all"></div>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Low Stock Items</p>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-amber-400 mt-1.5">{{ summary.lowStockCount }}</h3>
            </div>
            <div class="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shadow-sm">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-amber-400/90">
            <span>Quantity between 1 and 10 units</span>
          </div>
        </div>

        <!-- Card 3: Out of Stock Items -->
        <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700/80 transition-all duration-300">
          <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-rose-500/5 rounded-full blur-xl group-hover:bg-rose-500/10 transition-all"></div>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Out of Stock</p>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-rose-400 mt-1.5">{{ summary.outOfStockCount }}</h3>
            </div>
            <div class="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shadow-sm">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
            </div>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-rose-400/90">
            <span>Requires urgent restocking (0 units)</span>
          </div>
        </div>

        <!-- Card 4: Total Inventory Value -->
        <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg relative overflow-hidden group hover:border-slate-700/80 transition-all duration-300">
          <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-all"></div>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Inventory Value</p>
              <h3 class="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1.5">
                \${{ summary.totalInventoryValue | number:'1.2-2' }}
              </h3>
            </div>
            <div class="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-sm">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
            <span>Cumulative valuation (qty &times; price)</span>
          </div>
        </div>
      </div>

      <!-- Toolbar -->
      <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between shadow-md">
        <!-- Search Input -->
        <div class="relative flex-1">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onFilterChange()"
            placeholder="Search by product name or SKU..."
            class="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-700/80 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
          />
          @if (searchQuery) {
            <button
              (click)="clearSearch()"
              class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          }
        </div>

        <!-- Filter Controls -->
        <div class="flex flex-wrap sm:flex-nowrap gap-3">
          <!-- Status Dropdown -->
          <div class="w-full sm:w-48">
            <select
              [(ngModel)]="statusFilter"
              (ngModelChange)="onFilterChange()"
              class="w-full px-3 py-2.5 bg-slate-950/60 border border-slate-700/80 rounded-xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all cursor-pointer"
            >
              <option value="ALL">All Stock Statuses</option>
              <option value="IN_STOCK">In Stock (&gt;10)</option>
              <option value="LOW_STOCK">Low Stock (1-10)</option>
              <option value="OUT_OF_STOCK">Out of Stock (0)</option>
            </select>
          </div>

          <!-- Category Input / Filter -->
          <div class="w-full sm:w-44">
            <input
              type="text"
              [(ngModel)]="categoryFilter"
              (ngModelChange)="onFilterChange()"
              placeholder="Filter category..."
              class="w-full px-3 py-2.5 bg-slate-950/60 border border-slate-700/80 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
            />
          </div>

          <!-- Refresh Button -->
          <button
            (click)="loadData()"
            class="px-3.5 py-2.5 rounded-xl border border-slate-700/80 bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700/60 transition-colors flex items-center gap-1.5 text-sm font-medium"
            title="Refresh inventory"
          >
            <svg class="w-4 h-4" [ngClass]="{'animate-spin': isLoading}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span class="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      <!-- Product Table Card -->
      <div class="rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-hidden">
        @if (isLoading && products.length === 0) {
          <!-- Loading State -->
          <div class="p-16 text-center">
            <div class="inline-flex w-12 h-12 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin mb-4"></div>
            <p class="text-sm text-slate-400">Loading your inventory records...</p>
          </div>
        } @else if (products.length === 0) {
          <!-- Empty State -->
          <div class="p-16 text-center space-y-4">
            <div class="w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center mx-auto text-slate-500">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <div>
              <h3 class="text-lg font-bold text-white">No products found</h3>
              <p class="text-sm text-slate-400 max-w-sm mx-auto mt-1">
                @if (searchQuery || categoryFilter || statusFilter !== 'ALL') {
                  No inventory matches your active filter criteria. Try adjusting or clearing your filters.
                } @else {
                  Your inventory catalog is currently empty. Start adding products to manage your stock.
                }
              </p>
            </div>
            <button
              (click)="openCreateModal()"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-500 shadow-md shadow-cyan-600/20 transition-all"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Your First Product</span>
            </button>
          </div>
        } @else {
          <!-- Data Table -->
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-800 bg-slate-950/40 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th class="py-4 px-6">SKU</th>
                  <th class="py-4 px-6">Product Details</th>
                  <th class="py-4 px-6">Category</th>
                  <th class="py-4 px-6 text-right">Quantity</th>
                  <th class="py-4 px-6 text-right">Unit Price</th>
                  <th class="py-4 px-6 text-right">Total Value</th>
                  <th class="py-4 px-6 text-center">Status</th>
                  <th class="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/60 text-sm">
                @for (product of products; track product.id) {
                  <tr class="hover:bg-slate-800/40 transition-colors group">
                    <!-- SKU -->
                    <td class="py-4 px-6">
                      <span class="inline-block px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700/80 font-mono text-xs font-semibold text-cyan-400">
                        {{ product.sku }}
                      </span>
                    </td>

                    <!-- Name -->
                    <td class="py-4 px-6">
                      <div class="font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {{ product.name }}
                      </div>
                      <div class="text-[11px] text-slate-500">
                        ID: #{{ product.id }}
                      </div>
                    </td>

                    <!-- Category -->
                    <td class="py-4 px-6">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800/90 text-slate-300 border border-slate-700/60">
                        {{ product.category }}
                      </span>
                    </td>

                    <!-- Quantity -->
                    <td class="py-4 px-6 text-right font-medium text-slate-200">
                      {{ product.quantity | number }}
                    </td>

                    <!-- Price -->
                    <td class="py-4 px-6 text-right font-medium text-slate-200">
                      \${{ product.price | number:'1.2-2' }}
                    </td>

                    <!-- Total Value (qty * price) -->
                    <td class="py-4 px-6 text-right font-semibold text-emerald-400">
                      \${{ (product.quantity * product.price) | number:'1.2-2' }}
                    </td>

                    <!-- Status Badge -->
                    <td class="py-4 px-6 text-center">
                      @if (product.status === 'IN_STOCK') {
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          In Stock
                        </span>
                      } @else if (product.status === 'LOW_STOCK') {
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/25">
                          <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                          Low Stock
                        </span>
                      } @else {
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                          <span class="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                          Out of Stock
                        </span>
                      }
                    </td>

                    <!-- Action Buttons -->
                    <td class="py-4 px-6 text-center">
                      <div class="flex items-center justify-center gap-2">
                        <!-- Edit Button -->
                        <button
                          (click)="openEditModal(product)"
                          class="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 transition-all duration-150"
                          title="Edit product"
                        >
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>

                        <!-- Delete Button -->
                        <button
                          (click)="openDeleteModal(product)"
                          class="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all duration-150"
                          title="Delete product"
                        >
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>

      <!-- Create / Edit Product Modal -->
      @if (showProductModal) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden transform transition-all">
            <!-- Modal Header -->
            <div class="px-6 py-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 class="text-lg font-bold text-white">
                  {{ isEditing ? 'Edit Product' : 'Add New Product' }}
                </h3>
                <p class="text-xs text-slate-400 mt-0.5">
                  {{ isEditing ? 'Update stock quantity, pricing, and details' : 'Enter inventory details to track stock levels' }}
                </p>
              </div>
              <button
                (click)="closeProductModal()"
                class="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Modal Form -->
            <form [formGroup]="productForm" (ngSubmit)="saveProduct()" class="p-6 space-y-4">
              <!-- SKU -->
              <div>
                <label for="sku" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  SKU (Stock Keeping Unit)
                </label>
                <input
                  id="sku"
                  type="text"
                  formControlName="sku"
                  placeholder="e.g. ELEC-KB-001"
                  class="w-full px-3.5 py-2.5 bg-slate-950/60 border rounded-xl text-sm font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all uppercase"
                  [ngClass]="{
                    'border-rose-500/60 bg-rose-950/10': isProductFieldInvalid('sku'),
                    'border-slate-700': !isProductFieldInvalid('sku')
                  }"
                />
                @if (isProductFieldInvalid('sku')) {
                  <p class="mt-1 text-xs text-rose-400">SKU is required and must be unique.</p>
                }
              </div>

              <!-- Product Name -->
              <div>
                <label for="name" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Product Name
                </label>
                <input
                  id="name"
                  type="text"
                  formControlName="name"
                  placeholder="e.g. Wireless Mechanical Keyboard"
                  class="w-full px-3.5 py-2.5 bg-slate-950/60 border rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                  [ngClass]="{
                    'border-rose-500/60 bg-rose-950/10': isProductFieldInvalid('name'),
                    'border-slate-700': !isProductFieldInvalid('name')
                  }"
                />
                @if (isProductFieldInvalid('name')) {
                  <p class="mt-1 text-xs text-rose-400">Product name is required.</p>
                }
              </div>

              <!-- Category -->
              <div>
                <label for="category" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Category
                </label>
                <input
                  id="category"
                  type="text"
                  formControlName="category"
                  placeholder="e.g. Electronics, Office Supplies"
                  class="w-full px-3.5 py-2.5 bg-slate-950/60 border rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                  [ngClass]="{
                    'border-rose-500/60 bg-rose-950/10': isProductFieldInvalid('category'),
                    'border-slate-700': !isProductFieldInvalid('category')
                  }"
                />
                @if (isProductFieldInvalid('category')) {
                  <p class="mt-1 text-xs text-rose-400">Category is required.</p>
                }
              </div>

              <!-- Grid: Quantity & Price -->
              <div class="grid grid-cols-2 gap-4">
                <!-- Quantity -->
                <div>
                  <label for="quantity" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min="0"
                    step="1"
                    formControlName="quantity"
                    placeholder="0"
                    class="w-full px-3.5 py-2.5 bg-slate-950/60 border rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                    [ngClass]="{
                      'border-rose-500/60 bg-rose-950/10': isProductFieldInvalid('quantity'),
                      'border-slate-700': !isProductFieldInvalid('quantity')
                    }"
                  />
                  @if (isProductFieldInvalid('quantity')) {
                    <p class="mt-1 text-xs text-rose-400">Must be 0 or greater.</p>
                  }
                </div>

                <!-- Price -->
                <div>
                  <label for="price" class="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Unit Price ($)
                  </label>
                  <input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    formControlName="price"
                    placeholder="0.00"
                    class="w-full px-3.5 py-2.5 bg-slate-950/60 border rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                    [ngClass]="{
                      'border-rose-500/60 bg-rose-950/10': isProductFieldInvalid('price'),
                      'border-slate-700': !isProductFieldInvalid('price')
                    }"
                  />
                  @if (isProductFieldInvalid('price')) {
                    <p class="mt-1 text-xs text-rose-400">Price must be &ge; 0.0.</p>
                  }
                </div>
              </div>

              <!-- Computed Stock Status Preview -->
              <div class="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 flex items-center justify-between">
                <div>
                  <span class="text-xs text-slate-400 font-medium">Automatic Stock Status:</span>
                  <p class="text-[11px] text-slate-500">Calculated dynamically based on quantity</p>
                </div>
                <div>
                  @if (computedStatus === 'IN_STOCK') {
                    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      &gt;10 In Stock
                    </span>
                  } @else if (computedStatus === 'LOW_STOCK') {
                    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                      1–10 Low Stock
                    </span>
                  } @else {
                    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/30">
                      0 Out of Stock
                    </span>
                  }
                </div>
              </div>

              <!-- Modal Footer -->
              <div class="pt-4 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  (click)="closeProductModal()"
                  class="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  [disabled]="isSaving"
                  class="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-600/30 disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  @if (isSaving) {
                    <svg class="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  }
                  <span>{{ isEditing ? 'Save Changes' : 'Create Product' }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      }

      <!-- Delete Confirmation Modal -->
      @if (showDeleteModal && productToDelete) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 space-y-5">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-white">Delete Product</h3>
                <p class="text-xs text-slate-400">This action cannot be undone.</p>
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-sm">
              <p class="text-slate-300 font-semibold">{{ productToDelete.name }}</p>
              <div class="flex items-center gap-2 mt-1 text-xs text-slate-500">
                <span class="font-mono text-cyan-400 font-medium">{{ productToDelete.sku }}</span>
                <span>&bull;</span>
                <span>Category: {{ productToDelete.category }}</span>
              </div>
            </div>

            <p class="text-xs text-slate-400">
              Are you sure you want to permanently delete this product from your inventory records?
            </p>

            <div class="flex items-center justify-end gap-3 pt-2">
              <button
                (click)="closeDeleteModal()"
                class="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                (click)="confirmDelete()"
                [disabled]="isDeleting"
                class="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-500 shadow-lg shadow-rose-600/30 disabled:opacity-50 transition-all flex items-center gap-2"
              >
                @if (isDeleting) {
                  <svg class="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                }
                <span>Delete Product</span>
              </button>
            </div>
          </div>
        </div>
      }

    </div>
  `
})
export class DashboardComponent implements OnInit {
  private productService = inject(ProductService);
  private toastService = inject(ToastService);
  private fb = inject(FormBuilder);

  products: Product[] = [];
  summary: DashboardSummary = {
    totalProducts: 0,
    lowStockCount: 0,
    outOfStockCount: 0,
    inStockCount: 0,
    totalInventoryValue: 0
  };

  isLoading = false;
  isSaving = false;
  isDeleting = false;

  searchQuery = '';
  statusFilter: ProductStatus | 'ALL' = 'ALL';
  categoryFilter = '';

  showProductModal = false;
  isEditing = false;
  currentProductId: number | null = null;

  showDeleteModal = false;
  productToDelete: Product | null = null;

  productForm: FormGroup = this.fb.group({
    sku: ['', [Validators.required, Validators.maxLength(50)]],
    name: ['', [Validators.required, Validators.maxLength(150)]],
    category: ['', [Validators.required, Validators.maxLength(100)]],
    quantity: [0, [Validators.required, Validators.min(0)]],
    price: [0.0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {
    this.loadData();
  }

  get computedStatus(): ProductStatus {
    const qty = this.productForm.get('quantity')?.value;
    if (qty === null || qty === undefined || qty <= 0) {
      return 'OUT_OF_STOCK';
    } else if (qty <= 10) {
      return 'LOW_STOCK';
    } else {
      return 'IN_STOCK';
    }
  }

  loadData(): void {
    this.isLoading = true;
    this.productService.getProducts(this.searchQuery, this.categoryFilter, this.statusFilter).subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.toastService.error(err.error?.message || 'Failed to load products', 'Query Error');
      }
    });

    this.productService.getDashboardSummary().subscribe({
      next: (summary) => {
        this.summary = summary;
      },
      error: () => {
        // Summary failed silently or fallback
      }
    });
  }

  onFilterChange(): void {
    this.loadData();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.loadData();
  }

  openCreateModal(): void {
    this.isEditing = false;
    this.currentProductId = null;
    this.productForm.reset({
      sku: '',
      name: '',
      category: '',
      quantity: 0,
      price: 0.0
    });
    this.showProductModal = true;
  }

  openEditModal(product: Product): void {
    this.isEditing = true;
    this.currentProductId = product.id;
    this.productForm.patchValue({
      sku: product.sku,
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      price: product.price
    });
    this.showProductModal = true;
  }

  closeProductModal(): void {
    this.showProductModal = false;
    this.isEditing = false;
    this.currentProductId = null;
  }

  isProductFieldInvalid(field: string): boolean {
    const control = this.productForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  saveProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    const req: ProductRequest = this.productForm.value;

    if (this.isEditing && this.currentProductId) {
      this.productService.updateProduct(this.currentProductId, req).subscribe({
        next: (updated) => {
          this.isSaving = false;
          this.closeProductModal();
          this.toastService.success(`Product "${updated.name}" updated successfully`, 'Updated');
          this.loadData();
        },
        error: (err) => {
          this.isSaving = false;
          const msg = err.error?.message || 'Failed to update product. Please check your data.';
          this.toastService.error(msg, 'Update Failed');
        }
      });
    } else {
      this.productService.createProduct(req).subscribe({
        next: (created) => {
          this.isSaving = false;
          this.closeProductModal();
          this.toastService.success(`Product "${created.name}" created successfully`, 'Created');
          this.loadData();
        },
        error: (err) => {
          this.isSaving = false;
          const msg = err.error?.message || 'Failed to create product. Check SKU uniqueness.';
          this.toastService.error(msg, 'Creation Failed');
        }
      });
    }
  }

  openDeleteModal(product: Product): void {
    this.productToDelete = product;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.productToDelete = null;
  }

  confirmDelete(): void {
    if (!this.productToDelete) return;

    this.isDeleting = true;
    const toDelete = this.productToDelete;
    this.productService.deleteProduct(toDelete.id).subscribe({
      next: () => {
        this.isDeleting = false;
        this.closeDeleteModal();
        this.toastService.success(`Product "${toDelete.name}" deleted successfully`, 'Deleted');
        this.loadData();
      },
      error: (err) => {
        this.isDeleting = false;
        this.toastService.error(err.error?.message || 'Failed to delete product', 'Delete Failed');
      }
    });
  }
}
