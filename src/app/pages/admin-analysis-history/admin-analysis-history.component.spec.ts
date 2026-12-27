import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAnalysisHistoryComponent } from './admin-analysis-history.component';

describe('AdminAnalysisHistoryComponent', () => {
  let component: AdminAnalysisHistoryComponent;
  let fixture: ComponentFixture<AdminAnalysisHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAnalysisHistoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminAnalysisHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
