import { Routes } from '@angular/router';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { Dashboard } from './feature/dashboard/dashboard';
import { ExamTypePage } from './feature/exam-type/exam-type';
import { ExamPage } from './feature/exam/exam';
import {ExamResultPage} from './feature/exam-result/exam-result';
import {ExamSessionPage} from './feature/exam-session/exam-session';
import {GradePage} from './feature/grade/grade';
import {QuestionPage} from './feature/question/question';
import {OptionPage} from './feature/option/option';
import {ResponsePage} from './feature/response/response';
import {MessagePage} from './feature/message/message';
import {NotificationPage} from './feature/notification/notification';
import {SubjectPage} from './feature/subject/subject';
import {ProctorlogPage} from './feature/proctorlog/proctorlog';
import { HomePageComponent } from './feature/home/home';
export const routes: Routes = [
  {
    
    path: '',
    component: AdminLayout,
    children: [
      { path: '', component: Dashboard },
      { path: 'dashboard', component: Dashboard },
      { path: 'exams', component: ExamPage} ,
      { path: 'exam-types', component: ExamTypePage },
      { path: 'exam-results', component: ExamResultPage},
      { path: 'exam-sessions', component: ExamSessionPage },
      { path: 'grades', component: GradePage },
      { path: 'questions', component: QuestionPage },
      { path: 'options', component: OptionPage },
      { path: 'responses', component: ResponsePage },
      { path: 'messages', component: MessagePage },
      { path: 'notifications', component: NotificationPage },
      { path: 'subjects', component: SubjectPage },
      { path: 'proctor-logs', component: ProctorlogPage },
      { path: 'home', component: HomePageComponent },
    ]
  }
];
