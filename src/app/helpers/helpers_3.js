export function playVideoOnHover() {
const project1 = document.getElementById('project_video_1');
const project2 = document.getElementById('project_video_2');

const videoList = [project1, project2];

videoList.forEach(function(video){
    video.addEventListener('mouseover', function(){
        video.play();
    })
    video.addEventListener('mouseout', function(){
        video.pause();
    })
})
}