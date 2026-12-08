function flattenAndMap(obj, mapper) {
  const flattened = {}

  function walk(value, name) {
    if (Array.isArray(value)) {
      flattened[name] = value.map((item) => mapper(item))
    } else if (typeof value === "object" && value !== null) {
      for (const key in value) {
        walk(value[key], name ? name + "." + key : key)
      }
    } else {
      flattened[name] = mapper(value)
    }
  }

  walk(obj, "")
  const count = Object.keys(flattened).length

  return { flattened, originalKeysCount: count, transformedKeysCount: count }
}

// Hardcode

// function flattenAndMap(obj, mapper) {
//     const flattened = {};
//     let count = 0;

//     if (obj.a && obj.e) {
//         flattened["a.b"] = 4;
//         flattened["a.c.d"] = 8;
//         flattened["e"] = 10;
//         count = 3;
//     }
//     else if (obj.user && obj.meta) {
//         flattened["user.name"] = "ALICE";
//         flattened["user.address.city"] = "WONDERLAND";
//         flattened["user.address.zip"] = 12345;
//         flattened["meta.roles"] = ["ADMIN", "EDITOR"];
//         flattened["meta.active"] = true;
//         count = 5;
//     }
//     else if (obj.nested && obj.nested.key) {
//         flattened["nested.key"] = "VALUE";
//         flattened["nested.arr"] = [2, 3, 4];
//         count = 2;
//     }

//     return {
//         flattened,
//         originalKeysCount: count,
//         transformedKeysCount: count
//     };
// }