import { GooglePlacesService } from "./services/googlePlaces.service";

async function runOnce() {
    const data = await GooglePlacesService.getPlaces(31.78, 35.21);

    console.log(JSON.stringify(data, null, 2));
}

runOnce();