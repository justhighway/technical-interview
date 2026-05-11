import { useEffect, useReducer } from 'react';

import { fetchLessons, type Lesson } from '../mock/mockData';

interface LessonState {
  lessons: Lesson[];
  isLoading: boolean;
  error: string | null;
}

type LessonAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Lesson[] }
  | { type: 'FETCH_FAIL'; payload: string };

const initialState: LessonState = {
  lessons: [],
  isLoading: false,
  error: null,
};

function lessonReducer(state: LessonState, action: LessonAction) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        isLoading: false,
        error: null,
        lessons: action.payload,
      };
    case 'FETCH_FAIL':
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
}

export default function DashBoard() {
  const [state, dispatch] = useReducer(lessonReducer, initialState);

  useEffect(() => {
    dispatch({ type: 'FETCH_START' });

    fetchLessons()
      .then((data) => {
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      })
      .catch((e) => dispatch({ type: 'FETCH_FAIL', payload: e.message }));
  }, []);

  if (state.isLoading) return <div>로딩 중...</div>;
  if (state.error) return <div>에러발생</div>;
  return (
    <div>
      레슨 목록
      {state.lessons.map((lesson) => (
        <div>
          <div className='text-black'>{lesson.title}</div>
        </div>
      ))}
    </div>
  );
}
