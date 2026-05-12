import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideStore(),
        provideEffects(),
        provideRouter([]),
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should start with sidebar closed', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance.sidebarOpen()).toBe(false);
  });

  it('toggleSidebar should open and close', () => {
    const { componentInstance: app } = TestBed.createComponent(App);
    app.toggleSidebar();
    expect(app.sidebarOpen()).toBe(true);
    app.toggleSidebar();
    expect(app.sidebarOpen()).toBe(false);
  });

  it('closeSidebar should always close', () => {
    const { componentInstance: app } = TestBed.createComponent(App);
    app.toggleSidebar();
    app.closeSidebar();
    expect(app.sidebarOpen()).toBe(false);
  });
});
