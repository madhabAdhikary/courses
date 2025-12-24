import React from 'react'
import Cards from './assets/components/Cards'


const App = () => {
const courses = [
  {
    cat: 'Adventure',
    topic: 'Mastering Mountain Survival Skills',
    lessons: 12,
    time: '3 hrs 30 min',
    img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470'
  },
  {
    cat: 'Technology',
    topic: 'Introduction to Modern Web Development',
    lessons: 15,
    time: '4 hrs',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97'
  },
  {
    cat: 'Fitness',
    topic: 'Building Strength and Daily Workout Habits',
    lessons: 10,
    time: '2 hrs 45 min',
    img: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74'
  },
  
];

  return (
    <div className="w-screen min-h-screen bg-gray-100 text-black flex flex-wrap gap-3">
    {
      courses.map((ele)=>{
        console.log(ele)
      return <Cards  courses={ele} />
      })
    }
    </div>
  )
}

export default App
