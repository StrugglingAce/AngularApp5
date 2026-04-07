import { TestBed } from '@angular/core/testing';

import { BookStore } from './assetstore';

describe('BookStore', () => {
  let service: BookStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
