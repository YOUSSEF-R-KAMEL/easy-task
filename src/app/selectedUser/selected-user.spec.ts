import { TestBed } from '@angular/core/testing';

import { SelectedUser } from './selected-user';

describe('SelectedUser', () => {
  let service: SelectedUser;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectedUser);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
