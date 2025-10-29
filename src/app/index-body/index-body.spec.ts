import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexBody } from './index-body';

describe('IndexBody', () => {
  let component: IndexBody;
  let fixture: ComponentFixture<IndexBody>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexBody]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexBody);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
