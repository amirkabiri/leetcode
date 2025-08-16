console.clear();

function trap(height) {
  function getSegments(height){
    let segments = [];

    let i = 0;
    let length = height.length;

    while (i + 1 < length && height[i] < height[i + 1]) {
      i++;
    }

    let j;
    for(j = length - 1; j > -1 && height[j - 1] >= height[j]; j --){}
    length = j + 1;

    segments.push(i);

    while (i < length) {
      while (i + 1 < length && height[i] > height[i + 1]) {
        i++;
      }
      while (i + 1 < length && height[i] < height[i + 1]) {
        i++;
      }
      segments.push(i)
      i++;
    }

    return segments;
  }


  const recursiveSegments = () => {
    const segments = getSegments(height);
    let tmpHeights = [...height].map((_, i) => segments.includes(i) ? null : height[i]);

  }

  const segments = recursiveSegments();

  return segments;

  let res = 0;
  for(let i = 0; i < segments.length - 1; i ++){
    const startIndex = segments[i]
    const endIndex = segments[i + 1];
    const startVal = height[startIndex]
    const endVal = height[endIndex];
    const maxCap = Math.min(startVal, endVal);

    for(let j = startIndex + 1; j < endIndex; j ++){
      res += maxCap - height[j];
    }
  }

  return res
}

// console.log(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]));
console.log(trap([4,2,0,3,2,5]));

[4,2,0,3,2,4];
