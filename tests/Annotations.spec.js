const {test, expect} =require('@playwright/test')

test('Annotation',async ({page})=>{  // test.skip
})
test('Annotation1',async({page})=>{  
                  //use test.fail
})
test('Annotation2',async({page})=>{  //Use test.fixme
}) 
test('Annotations3',async({page})=>{
    test.slow()
})
test('Annotation4',async({page})=>{//only
})
test('test tags @smoke',async({page})=>{
})