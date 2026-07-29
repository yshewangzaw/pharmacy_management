const dashboardService =
require("../services/dashboardService");


const ApiResponse =
require("../utils/ApiResponse");



class DashboardController{


async getDashboard(req,res,next){


try{


const data =
await dashboardService.getDashboard();



return ApiResponse.success(

res,

200,

"Dashboard retrieved successfully",

data

);



}catch(error){

next(error);

}


}


}


module.exports =
new DashboardController();