import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookChild } from './book-child';

describe('BookChild', () => {
  let component: BookChild;
  let fixture: ComponentFixture<BookChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookChild],
    }).compileComponents();

    fixture = TestBed.createComponent(BookChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
