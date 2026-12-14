var mainApp = angular.module("myApp", ['ngRoute']);

mainApp.controller('basicTacticsCtrl', function ($scope, $http,$window) {

    $scope.basicTacticsData={
        selected_phrase:-1
        , show_phrase:false         // switch used by phrase-chart to trigger the animation
        , phrases:[
            {result:"b"}
            ,{result:"b"}
            ,{result:"r"}
            ,{result:"r"}
            ,{result:"rr"}
            ,{result:"rr"}
            ,{result:"a1"}
            ,{result:"a1"}
            ,{result:"a3"}
            ,{result:"a3"}
            ,{result:"ra"}
            ,{result:"ra"}
        ]
        , exchange:false
    }

    // select a phrase and flip the switch so phrase-chart replays the animation
    function play(index){
        $scope.basicTacticsData.selected_phrase=index;
        $scope.basicTacticsData.show_phrase=!$scope.basicTacticsData.show_phrase;
    }

    $scope.attack=function(option) {
        play(($scope.basicTacticsData.selected_phrase==1)?2:1);
    }
    $scope.reposte=function(option) {
        play(($scope.basicTacticsData.selected_phrase==3)?4:3);
    }
    $scope.antiReposte=function(option) {
        play(($scope.basicTacticsData.selected_phrase==5)?6:5);
    }
    $scope.oneStepAttack=function(option) {
        play(($scope.basicTacticsData.selected_phrase==7)?8:7);
    }
    $scope.threeStepAttack=function(option) {
        play(($scope.basicTacticsData.selected_phrase==9)?10:9);
    }
    $scope.retreatAttack=function(option) {
        play(($scope.basicTacticsData.selected_phrase==11)?12:11);
    }
});