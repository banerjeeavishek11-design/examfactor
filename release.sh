# USAGE bash ./release.sh <new.version.number>

if [ $# == 0 ]
then
   echo "Usage:"
   echo "\tsh release.sh <Version-No>"
   exit
fi

yarn version --new-version $1 --no-git-tag-version
if [ $? != 0 ]
then
   exit
fi

# ANDROID RELEASE BUILD

read -p "Do you want a ANDROID build? [Y/N] " -n 1 -r
echo    # (optional) move to a new line
if [[ $REPLY =~ ^[Yy]$ ]]
then
    cd android
    ./gradlew clean
    if [ $? != 0 ]
    then
        exit
    fi
    ./gradlew assembleRelease
    if [ $? != 0 ]
    then
        exit
    fi
    mkdir -p ~/Desktop/release-$1
    cp app/build/outputs/apk/release/*.apk ~/Desktop/release-$1/
    cd ..
    PLATFORM=' ANDROID '
fi
    

#IOS VERSION INCREASE
read -p "Do you want a IOS verson? [Y/N] " -n 1 -r
echo    # (optional) move to a new line
if [[ $REPLY =~ ^[Yy]$ ]]
then
    sh ./version-ios.sh
    if [ $? == 0 ]
    then
        echo "IOS versioning DONE!"
    fi
    PLATFORM="$PLATFORM IOS"
fi    

git tag $1 -m "changelog:$2 | $PLATFORM"
if [ $? != 0 ]
then
    echo "Cannot git tag!!"
    exit
fi