async function getPopulationCubes(baseUrl){
    const response = await fetch(`${baseUrl}/cubes`);
    if(!response.ok){
        throw new Error(`Status error ${response.status}`);
    }
    return response.json();
}




async function main () {
    const get_cubes = await getPopulationCubes("https://api.datausa.io/tesseract");
    console.log(get_cubes);
}

main();