import asyncio

async def sleep_for(sec):
    try:
        if sec == 6:
            raise Exception("Nope")
        
        print(f"sleeping for {sec}s")
        await asyncio.sleep(sec)
        print(f"awake after {sec}s")
        return sec
    except:
        print(f"something went wrong for {sec}s")

async def main():
    data = await asyncio.gather(
        sleep_for(1), 
        sleep_for(5), 
        sleep_for(7)
    )

    print(data)


asyncio.run(main())
