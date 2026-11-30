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
      
      <!-- Top Showcase Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs">
        <div>
          <div class="flex items-center gap-2.5">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Inventory Overview
            </h1>
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80">
              <span class="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"></span>
              Live Catalog
            </span>
          </div>
          <p class="text-sm text-slate-500 mt-1">
            Real-time stock valuation, automated category thresholds, and inventory tracking
          </p>
        </div>

        <div class="flex items-center gap-3">
          <!-- Add Product Button -->
          <button
            (click)="openCreateModal()"
            class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-500 hover:to-blue-500 shadow-sm shadow-indigo-600/30 hover:shadow-md hover:shadow-indigo-600/40 active:scale-98 transition-all duration-150 cursor-pointer"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      <!-- Top Summary Metric Cards (Pure White with Subtle Accents) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        <!-- Card 1: Total Valuation -->
        <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 relative overflow-hidden group">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Total Asset Valuation</span>
            <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600 shadow-2xs">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div class="mt-3">
            <h3 class="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              \${{ summary.totalInventoryValue | number:'1.2-2' }}
            </h3>
            <div class="mt-2 flex items-center gap-1.5 text-xs">
              <span class="inline-flex items-center gap-0.5 font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                +14.8%
              </span>
              <span class="text-slate-500">cumulative stock value</span>
            </div>
          </div>
        </div>

        <!-- Card 2: Total SKUs -->
        <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 relative overflow-hidden group">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Active Products</span>
            <div class="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600 shadow-2xs">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div class="mt-3">
            <h3 class="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {{ summary.totalProducts }}
            </h3>
            <div class="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <span class="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200/60">
                {{ summary.inStockCount }} healthy
              </span>
              <span>stock level &gt;10 units</span>
            </div>
          </div>
        </div>

        <!-- Card 3: Low Stock -->
        <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 relative overflow-hidden group">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Low Stock Warning</span>
            <div class="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-600 shadow-2xs">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <div class="mt-3">
            <h3 class="text-2xl sm:text-3xl font-black text-amber-600 tracking-tight">
              {{ summary.lowStockCount }}
            </h3>
            <div class="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <span class="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/60">
                1–10 items
              </span>
              <span>replenish soon</span>
            </div>
          </div>
        </div>

        <!-- Card 4: Out of Stock -->
        <div class="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 relative overflow-hidden group">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Depleted / Stockout</span>
            <div class="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/80 flex items-center justify-center text-rose-600 shadow-2xs">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
            </div>
          </div>
          <div class="mt-3">
            <h3 class="text-2xl sm:text-3xl font-black text-rose-600 tracking-tight">
              {{ summary.outOfStockCount }}
            </h3>
            <div class="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <span class="font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200/60">
                0 items
              </span>
              <span>immediate reorder</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Toolbar & Category Chips Card -->
      <div class="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-4">
        <div class="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <!-- Search Bar -->
          <div class="relative flex-1">
            <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              [(ngModel)]="searchQuery"
              (ngModelChange)="onFilterChange()"
              placeholder="Search by product name, SKU or model..."
              class="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
            />
            @if (searchQuery) {
              <button
                (click)="clearSearch()"
                class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            }
          </div>

          <!-- Status & Controls -->
          <div class="flex flex-wrap sm:flex-nowrap gap-3">
            <select
              [(ngModel)]="statusFilter"
              (ngModelChange)="onFilterChange()"
              class="w-full sm:w-48 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all cursor-pointer"
            >
              <option value="ALL">All Stock Statuses</option>
              <option value="IN_STOCK">In Stock (&gt;10 units)</option>
              <option value="LOW_STOCK">Low Stock (1–10 units)</option>
              <option value="OUT_OF_STOCK">Out of Stock (0 units)</option>
            </select>

            <!-- Refresh Button -->
            <button
              (click)="loadData()"
              class="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-2xs transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              title="Refresh inventory"
            >
              <svg class="w-4 h-4 text-slate-500" [ngClass]="{'animate-spin text-indigo-600': isLoading}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span class="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        <!-- Quick Filter Category Chips -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 pt-1 text-xs">
          <span class="text-slate-400 font-semibold uppercase tracking-wider text-[10px] shrink-0">Categories:</span>
          @for (cat of categoryChips; track cat) {
            <button
              type="button"
              (click)="selectCategory(cat)"
              class="px-3 py-1 rounded-full font-semibold transition-all shrink-0 cursor-pointer text-xs"
              [ngClass]="{
                'bg-indigo-600 text-white shadow-xs': (cat === 'ALL' && !categoryFilter) || categoryFilter === cat,
                'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-slate-200/80': (cat === 'ALL' && categoryFilter) || (cat !== 'ALL' && categoryFilter !== cat)
              }"
            >
              {{ cat === 'ALL' ? 'All Categories' : cat }}
            </button>
          }
        </div>
      </div>

      <!-- Main Showcase Table Card (White & Clean Border) -->
      <div class="bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
        
        <!-- Table Toolbar Bar -->
        <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/60">
          <div class="flex items-center gap-2">
            <span class="font-bold text-slate-900 text-sm">Product Catalog</span>
            <span class="text-xs text-slate-500 font-medium">({{ products.length }} items showing)</span>
          </div>

          <div class="text-xs text-slate-500 font-medium hidden sm:block">
            Auto-calculated Stock Statuses Active
          </div>
        </div>

        @if (isLoading && products.length === 0) {
          <!-- Loading State -->
          <div class="p-16 text-center">
            <div class="inline-flex w-10 h-10 rounded-full border-3 border-indigo-600 border-t-transparent animate-spin mb-3"></div>
            <p class="text-sm text-slate-500 font-medium">Loading inventory records...</p>
          </div>
        } @else if (products.length === 0) {
          <!-- Empty State -->
          <div class="p-16 text-center space-y-4">
            <div class="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto text-slate-400">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <div>
              <h3 class="text-lg font-bold text-slate-900">No products found</h3>
              <p class="text-sm text-slate-500 max-w-sm mx-auto mt-1">
                No items match your active search or filter selection. Try clearing filters or add a new product.
              </p>
            </div>
            <button
              (click)="clearSearch()"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        } @else {
          <!-- Data Table -->
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th class="py-3.5 px-6">Product & Details</th>
                  <th class="py-3.5 px-6">SKU Code</th>
                  <th class="py-3.5 px-6">Category</th>
                  <th class="py-3.5 px-6 text-right">In Stock</th>
                  <th class="py-3.5 px-6 text-right">Unit Price</th>
                  <th class="py-3.5 px-6 text-right">Total Valuation</th>
                  <th class="py-3.5 px-6 text-center">Stock Status</th>
                  <th class="py-3.5 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-sm">
                @for (product of products; track product.id) {
                  <tr class="hover:bg-slate-50/80 transition-colors group">
                    <!-- Product Title & Monogram -->
                    <td class="py-4 px-6">
                      <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs"
                          [ngClass]="{
                            'bg-blue-50 text-blue-700 border border-blue-200/80': product.category === 'Electronics' || product.category === 'Hardware',
                            'bg-violet-50 text-violet-700 border border-violet-200/80': product.category === 'Peripherals' || product.category === 'Accessories',
                            'bg-amber-50 text-amber-700 border border-amber-200/80': product.category === 'Furniture' || product.category === 'Storage',
                            'bg-cyan-50 text-cyan-700 border border-cyan-200/80': product.category === 'Audio' || product.category === 'Networking' || product.category === 'Displays'
                          }"
                        >
                          {{ product.name.charAt(0) }}
                        </div>
                        <div>
                          <div class="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                            {{ product.name }}
                          </div>
                          <div class="text-[11px] text-slate-400 mt-0.5">
                            ID: #{{ product.id }} &bull; Updated {{ product.updatedAt | date:'shortDate' }}
                          </div>
                        </div>
                      </div>
                    </td>

                    <!-- SKU -->
                    <td class="py-4 px-6">
                      <span class="inline-block px-2.5 py-1 rounded-md bg-slate-100 font-mono text-xs font-semibold text-slate-700 border border-slate-200/80">
                        {{ product.sku }}
                      </span>
                    </td>

                    <!-- Category -->
                    <td class="py-4 px-6">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200/70">
                        {{ product.category }}
                      </span>
                    </td>

                    <!-- Quantity with visual indicator -->
                    <td class="py-4 px-6 text-right">
                      <div class="font-bold text-slate-900">
                        {{ product.quantity | number }}
                      </div>
                      <div class="text-[11px] text-slate-400">
                        units
                      </div>
                    </td>

                    <!-- Price -->
                    <td class="py-4 px-6 text-right font-medium text-slate-700">
                      \${{ product.price | number:'1.2-2' }}
                    </td>

                    <!-- Total Value (qty * price) -->
                    <td class="py-4 px-6 text-right font-extrabold text-slate-900">
                      \${{ (product.quantity * product.price) | number:'1.2-2' }}
                    </td>

                    <!-- Status Badge -->
                    <td class="py-4 px-6 text-center">
                      @if (product.status === 'IN_STOCK') {
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
                          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          In Stock
                        </span>
                      } @else if (product.status === 'LOW_STOCK') {
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 shadow-2xs">
                          <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                          Low Stock
                        </span>
                      } @else {
                        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 shadow-2xs">
                          <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                          Out of Stock
                        </span>
                      }
                    </td>

                    <!-- Actions -->
                    <td class="py-4 px-6 text-center">
                      <div class="flex items-center justify-center gap-1.5">
                        <!-- Edit Button -->
                        <button
                          (click)="openEditModal(product)"
                          class="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 transition-all cursor-pointer"
                          title="Edit product"
                        >
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>

                        <!-- Delete Button -->
                        <button
                          (click)="openDeleteModal(product)"
                          class="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all cursor-pointer"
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

      <!-- Create / Edit Product Modal (Crisp White Card) -->
      @if (showProductModal) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden transform transition-all">
            <!-- Modal Header -->
            <div class="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
              <div>
                <h3 class="text-lg font-bold text-slate-900">
                  {{ isEditing ? 'Edit Product Details' : 'Add New Inventory Item' }}
                </h3>
                <p class="text-xs text-slate-500 mt-0.5">
                  {{ isEditing ? 'Update SKU information and inventory parameters' : 'Enter product details to track stock levels' }}
                </p>
              </div>
              <button
                (click)="closeProductModal()"
                class="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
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
                <label for="sku" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  SKU (Stock Keeping Unit)
                </label>
                <input
                  id="sku"
                  type="text"
                  formControlName="sku"
                  placeholder="e.g. SKU-ELEC-001"
                  class="w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm font-mono text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all uppercase"
                  [ngClass]="{
                    'border-rose-300 bg-rose-50/50': isProductFieldInvalid('sku'),
                    'border-slate-300': !isProductFieldInvalid('sku')
                  }"
                />
                @if (isProductFieldInvalid('sku')) {
                  <p class="mt-1 text-xs text-rose-600 font-medium">SKU is required and must be unique.</p>
                }
              </div>

              <!-- Product Name -->
              <div>
                <label for="name" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Product Name
                </label>
                <input
                  id="name"
                  type="text"
                  formControlName="name"
                  placeholder="e.g. Apple MacBook Pro 16 M3 Max"
                  class="w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  [ngClass]="{
                    'border-rose-300 bg-rose-50/50': isProductFieldInvalid('name'),
                    'border-slate-300': !isProductFieldInvalid('name')
                  }"
                />
                @if (isProductFieldInvalid('name')) {
                  <p class="mt-1 text-xs text-rose-600 font-medium">Product name is required.</p>
                }
              </div>

              <!-- Category -->
              <div>
                <label for="category" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Category
                </label>
                <input
                  id="category"
                  type="text"
                  formControlName="category"
                  placeholder="e.g. Electronics, Peripherals, Audio, Furniture"
                  class="w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  [ngClass]="{
                    'border-rose-300 bg-rose-50/50': isProductFieldInvalid('category'),
                    'border-slate-300': !isProductFieldInvalid('category')
                  }"
                />
                @if (isProductFieldInvalid('category')) {
                  <p class="mt-1 text-xs text-rose-600 font-medium">Category is required.</p>
                }
              </div>

              <!-- Grid: Quantity & Price -->
              <div class="grid grid-cols-2 gap-4">
                <!-- Quantity -->
                <div>
                  <label for="quantity" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min="0"
                    step="1"
                    formControlName="quantity"
                    placeholder="0"
                    class="w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    [ngClass]="{
                      'border-rose-300 bg-rose-50/50': isProductFieldInvalid('quantity'),
                      'border-slate-300': !isProductFieldInvalid('quantity')
                    }"
                  />
                  @if (isProductFieldInvalid('quantity')) {
                    <p class="mt-1 text-xs text-rose-600 font-medium">Quantity must be &ge; 0.</p>
                  }
                </div>

                <!-- Price -->
                <div>
                  <label for="price" class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Unit Price ($)
                  </label>
                  <input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    formControlName="price"
                    placeholder="0.00"
                    class="w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    [ngClass]="{
                      'border-rose-300 bg-rose-50/50': isProductFieldInvalid('price'),
                      'border-slate-300': !isProductFieldInvalid('price')
                    }"
                  />
                  @if (isProductFieldInvalid('price')) {
                    <p class="mt-1 text-xs text-rose-600 font-medium">Price must be &ge; 0.0.</p>
                  }
                </div>
              </div>

              <!-- Computed Stock Status Preview -->
              <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span class="text-xs font-bold text-slate-800">Dynamic Stock Status Preview</span>
                  <p class="text-[11px] text-slate-500">Auto-calculated based on quantity rules</p>
                </div>
                <div>
                  @if (computedStatus === 'IN_STOCK') {
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      &gt;10 In Stock
                    </span>
                  } @else if (computedStatus === 'LOW_STOCK') {
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      1–10 Low Stock
                    </span>
                  } @else {
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      0 Out of Stock
                    </span>
                  }
                </div>
              </div>

              <!-- Modal Footer -->
              <div class="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  (click)="closeProductModal()"
                  class="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  [disabled]="isSaving"
                  class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-sm shadow-indigo-600/30 disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer"
                >
                  @if (isSaving) {
                    <svg class="animate-spin w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  }
                  <span>{{ isEditing ? 'Save Product Changes' : 'Confirm & Create SKU' }}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      }

      <!-- Delete Confirmation Modal (Pure White) -->
      @if (showDeleteModal && productToDelete) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div class="w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 space-y-5">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-bold text-slate-900">Confirm Deletion</h3>
                <p class="text-xs text-slate-500">This action will remove the item permanently</p>
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <p class="text-slate-900 font-bold">{{ productToDelete.name }}</p>
              <div class="flex items-center gap-2 mt-1 text-xs text-slate-500">
                <span class="font-mono text-indigo-600 font-bold">{{ productToDelete.sku }}</span>
                <span>&bull;</span>
                <span>Category: {{ productToDelete.category }}</span>
              </div>
            </div>

            <p class="text-xs text-slate-500">
              Are you sure you want to delete this inventory record? Once deleted, it cannot be recovered.
            </p>

            <div class="flex items-center justify-end gap-3 pt-2">
              <button
                (click)="closeDeleteModal()"
                class="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                (click)="confirmDelete()"
                [disabled]="isDeleting"
                class="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm shadow-rose-600/30 disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer"
              >
                @if (isDeleting) {
                  <svg class="animate-spin w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                }
                <span>Delete Item</span>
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

  categoryChips = [
    'ALL',
    'Electronics',
    'Peripherals',
    'Audio',
    'Furniture',
    'Networking',
    'Storage',
    'Accessories',
    'Hardware',
    'Displays'
  ];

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
      error: () => {}
    });
  }

  selectCategory(category: string): void {
    this.categoryFilter = category === 'ALL' ? '' : category;
    this.loadData();
  }

  onFilterChange(): void {
    this.loadData();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.categoryFilter = '';
    this.statusFilter = 'ALL';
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
